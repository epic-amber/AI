import type { IoTFlow } from '../types';

export const IOT_FLOWS: Record<string, IoTFlow> = {
  temp_engine: {
    id: 'temp_engine',
    title: 'Temperature Alert → Engine Block',
    description: 'Monitor cargo temperature sensor. If it exceeds 75°C, immediately send engine block command to the device.',
    nodes: [
      { id: 1, type: 'data_source',         title: 'Refrigerator Trucks',   data: { sources: [12345, 67890] },                                                                                                       explain: 'Entry point. Subscribes to real-time telemetry from devices #12345 and #67890 (refrigerator trucks). All downstream nodes receive only data from these devices.' },
      { id: 2, type: 'initiate_attributes', title: 'Convert Temperature',   data: { items: [{ name: 'temp_celsius', value: '(temperature_f - 32) * 5/9' }] },                                                        explain: 'Transforms raw Fahrenheit sensor value to Celsius using the expression `(temperature_f - 32) * 5/9`. The result is stored as attribute `temp_celsius` for downstream use.' },
      { id: 3, type: 'logic',               title: 'Check Overheat',        data: { name: 'is_overheating', condition: "value('temp_celsius', 0, 'valid') > 75" },                                                   explain: 'Evaluates condition every time data arrives. THEN path fires when temp_celsius > 75. ELSE path handles normal state. Creates boolean attribute `is_overheating`.' },
      { id: 4, type: 'action',              title: 'Block Engine + Alert',  data: { actions: [{ command: 'engine_block', reliable: true }, { number: 1, value: false }] },                                           explain: 'Sends reliable GPRS command `engine_block` to the device (retried until acknowledged). Also disables Output #1 (cooling relay). Both actions execute sequentially.' },
      { id: 5, type: 'output_endpoint',     title: 'Send to Navixy',        data: { output_endpoint_type: 'output_navixy' },                                                                                          explain: 'Routes all processed attributes (temp_celsius, is_overheating) back to Navixy tracking module as custom sensors, visible in the tracker dashboard.' },
    ],
    edges: [
      { from: 1, to: 2, type: 'default'   },
      { from: 2, to: 3, type: 'default'   },
      { from: 3, to: 4, type: 'then_edge' },
      { from: 3, to: 5, type: 'else_edge' },
    ],
  },
  speed_geofence: {
    id: 'speed_geofence',
    title: 'Night Speed Limit Alert',
    description: 'Detect speeding above 60 km/h between 18:00–06:00. Send a warning command and log to MQTT.',
    nodes: [
      { id: 1, type: 'data_source',         title: 'All Fleet Vehicles',    data: { sources: [11111, 22222, 33333] },                                                                                                 explain: 'Receives real-time telemetry from all 3 fleet vehicles simultaneously.' },
      { id: 2, type: 'initiate_attributes', title: 'Current Hour',          data: { items: [{ name: 'current_hour', value: 'hour(now())' }] },                                                                        explain: 'Calculates current server hour using built-in `hour(now())` function. Stored as `current_hour` attribute for time-based condition evaluation downstream.' },
      { id: 3, type: 'logic',               title: 'Night Speeding?',       data: { name: 'night_speeding', condition: "value('speed',0,'valid') > 60 && (value('current_hour',0,'valid') >= 18 || value('current_hour',0,'valid') <= 6)" }, explain: 'Compound condition: speed above 60 km/h AND hour is between 18:00–06:00. Both conditions must be true simultaneously.' },
      { id: 4, type: 'action',              title: 'Driver Warning',        data: { actions: [{ command: 'buzzer_on', reliable: false }, { number: 2, value: true }] },                                               explain: 'Fire-and-forget buzzer command to alert driver in-cab. Also enables Output #2 (dashboard warning LED). `reliable: false` = no retry if device offline.' },
      { id: 5, type: 'output_endpoint',     title: 'Log to MQTT',           data: { output_endpoint_type: 'output_mqtt_client', output_endpoint_id: 45678 },                                                         explain: 'Forwards event to external MQTT broker (endpoint #45678) for third-party analytics or alerting systems via MQTT 5.0 protocol.' },
    ],
    edges: [
      { from: 1, to: 2, type: 'default'   },
      { from: 2, to: 3, type: 'default'   },
      { from: 3, to: 4, type: 'then_edge' },
      { from: 3, to: 5, type: 'then_edge' },
    ],
  },
  fuel_anomaly: {
    id: 'fuel_anomaly',
    title: 'Fuel Theft Detection',
    description: 'Compare current and previous fuel reading. If drop exceeds 15% with engine off, flag as theft and immobilize.',
    nodes: [
      { id: 1, type: 'data_source',         title: 'Fuel-Monitored Trucks', data: { sources: [99001, 99002] },                                                                                                        explain: 'Subscribes to data from two trucks equipped with precision fuel level sensors.' },
      { id: 2, type: 'initiate_attributes', title: 'Fuel Delta',            data: { items: [{ name: 'fuel_drop', value: "value('fuel_level',1,'valid') - value('fuel_level',0,'valid')" }] },                        explain: 'Calculates fuel drop using historical index: index 1 = previous reading, index 0 = current. IoT Logic stores up to 12 historical values per parameter.' },
      { id: 3, type: 'logic',               title: 'Theft Condition',       data: { name: 'fuel_theft_suspect', condition: "value('fuel_drop',0,'valid') > 15 && value('engine_on',0,'valid') == false" },          explain: 'Fuel drop > 15 units AND engine not running → suspicious drain event. Both conditions required. Triggers THEN path for immediate action.' },
      { id: 4, type: 'action',              title: 'Lock + Notify',         data: { actions: [{ number: 1, value: false }, { command: 'immobilize', reliable: true }] },                                             explain: 'Disables Output #1 (fuel pump relay) and sends reliable `immobilize` GPRS command to physically prevent vehicle movement.' },
      { id: 5, type: 'output_endpoint',     title: 'Navixy Dashboard',      data: { output_endpoint_type: 'output_navixy' },                                                                                          explain: 'Sends `fuel_drop` and `fuel_theft_suspect` attributes to Navixy for dashboard visibility, historical logging, and alert generation.' },
    ],
    edges: [
      { from: 1, to: 2, type: 'default'   },
      { from: 2, to: 3, type: 'default'   },
      { from: 3, to: 4, type: 'then_edge' },
      { from: 4, to: 5, type: 'default'   },
    ],
  },
};

/* Colors aligned to design system: accent blue, success, warning, danger, glow */
export const NODE_TYPE_META: Record<string, { color: string; icon: string; label: string }> = {
  data_source:          { color: '#2563EB', icon: '⬡', label: 'Data Source'         },
  initiate_attributes:  { color: '#22C55E', icon: '≋', label: 'Initiate Attribute'  },
  logic:                { color: '#F59E0B', icon: '◇', label: 'Logic'               },
  action:               { color: '#EF4444', icon: '▶', label: 'Action'              },
  output_endpoint:      { color: '#60A5FA', icon: '◉', label: 'Output Endpoint'     },
};
