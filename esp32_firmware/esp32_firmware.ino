/*
  ====================================================================================
  VOLT SMART GRID - ESP32 TELEMETRY & LIGHT BULB RELAY FIRMWARE
  ====================================================================================
  Target Board: ESP32 Dev Module (ESP32-WROOM-32)
  Sensors: ZMPT101B (AC Voltage Sensor) & ACS712 (Hall-Effect Current Sensor)
  Actuator: 5V Relay Module (Wired to control power grid line to Light Bulb)
  
  WIRING INSTRUCTIONS:
  ---------------------
  ZMPT101B AC Voltage Sensor:
    - VCC -> ESP32 5V (or Vin)
    - GND -> ESP32 GND
    - OUT -> ESP32 GPIO 34 (ADC1_CH6)

  ACS712 Current Sensor (20A or 30A version):
    - VCC -> ESP32 5V (or Vin)
    - GND -> ESP32 GND
    - OUT -> ESP32 GPIO 35 (ADC1_CH7)
    
  Bulb Control Relay:
    - VCC -> Relay 5V VCC
    - GND -> Relay GND
    - IN  -> ESP32 GPIO 18 (Active HIGH relay triggers line feed to bulb)
    
  Built-in LED:
    - GPIO 2 (Blinks on telemetry request handling)
    
  NO EXTERNAL LIBRARIES REQUIRED:
    * Standard ESP32 board core includes: <WiFi.h> and <WebServer.h> out of the box.
    * No need to install ArduinoJson or WebSocketsServer!
  ====================================================================================
*/

#include <WiFi.h>
#include <WebServer.h>

// Wi-Fi Configurations prefilled for user hotspot
const char* ssid     = "rahu";
const char* password = "2334445555";

// Access Point Configurations (Broadcasted by ESP32)
const char* ap_ssid     = "VOLT_SMART_GRID";
const char* ap_password = "password123";

// Pin Configurations
#define VOLTAGE_PIN     34
#define CURRENT_PIN     35
#define BULB_RELAY_PIN  18
#define LED_PIN         2

// Calibration Constants (Adjust these based on multimeter references)
const float VOLTAGE_CALIBRATION = 74.25;  // Multiplier to convert raw RMS to actual line Volts
const float CURRENT_CALIBRATION = 0.0264; // Multiplier to convert raw RMS deviation to Amperes
const int ADC_RESOLUTION = 4095;         // 12-bit ADC on ESP32
const float V_REF = 3.3;                 // ESP32 reference voltage

// Cumulative Energy calculations
double cumulativeEnergyKWh = 0.0;
unsigned long lastEnergyCalcTime = 0;

// HTTP Web Server
WebServer server(80);

// True RMS calculation variables
float getRMSVoltage() {
  unsigned long startMillis = millis();
  long sumVal = 0;
  int count = 0;
  
  // Pass 1: Measure the actual midpoint of the AC wave cycle dynamically (20ms for 50Hz Grid)
  while (millis() - startMillis < 20) {
    sumVal += analogRead(VOLTAGE_PIN);
    count++;
  }
  if (count == 0) return 0.0;
  float dcOffset = (float)sumVal / count;
  
  // Pass 2: Compute RMS relative to the dynamic DC offset
  long sumOfSquares = 0;
  count = 0;
  startMillis = millis();
  while (millis() - startMillis < 20) {
    float val = analogRead(VOLTAGE_PIN);
    float deviation = val - dcOffset;
    sumOfSquares += deviation * deviation;
    count++;
  }
  
  if (count == 0) return 0.0;
  float meanSquare = (float)sumOfSquares / count;
  float rmsRaw = sqrt(meanSquare);
  
  float voltage = rmsRaw * (V_REF / ADC_RESOLUTION) * VOLTAGE_CALIBRATION;
  if (voltage < 25.0) voltage = 0.0; // Filter out floating pin noise
  return voltage;
}

float getRMSCurrent() {
  if (digitalRead(BULB_RELAY_PIN) == LOW) {
    return 0.0;
  }

  unsigned long startMillis = millis();
  long sumVal = 0;
  int count = 0;
  
  // Pass 1: Measure current sensor midpoint dynamically (zero load reference value)
  while (millis() - startMillis < 20) {
    sumVal += analogRead(CURRENT_PIN);
    count++;
  }
  if (count == 0) return 0.0;
  float dcOffset = (float)sumVal / count;
  
  // Pass 2: Compute RMS deviation relative to that midpoint
  long sumOfSquares = 0;
  count = 0;
  startMillis = millis();
  while (millis() - startMillis < 20) {
    float val = analogRead(CURRENT_PIN);
    float deviation = val - dcOffset;
    sumOfSquares += deviation * deviation;
    count++;
  }
  
  if (count == 0) return 0.0;
  float meanSquare = (float)sumOfSquares / count;
  float rmsRaw = sqrt(meanSquare);
  
  float current = rmsRaw * CURRENT_CALIBRATION;
  if (current < 0.15) current = 0.0; // Filter out relay-coil coupling/electromagnetic noise floor
  return current;
}

// Setup CORS headers to allow browser requests from dashboard (no CORS block)
void sendCORSHeaders() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "*");
}

// REST Endpoint: Get Telemetry Values
void handleGetTelemetry() {
  digitalWrite(LED_PIN, HIGH);
  
  float voltage = getRMSVoltage();
  float current = getRMSCurrent();
  float activePower = voltage * current;
  
  // Calculate Cumulative Energy
  unsigned long now = millis();
  float timeElapsedHours = (float)(now - lastEnergyCalcTime) / 3600000.0;
  lastEnergyCalcTime = now;
  
  double addedEnergy = (activePower * timeElapsedHours) / 1000.0;
  cumulativeEnergyKWh += addedEnergy;

  // Build JSON String manually to prevent library compilation error
  String jsonResponse = "{";
  jsonResponse += "\"voltage\":" + String(voltage, 1) + ",";
  jsonResponse += "\"current\":" + String(current, 2) + ",";
  jsonResponse += "\"power\":" + String(activePower, 0) + ",";
  jsonResponse += "\"energy\":" + String(cumulativeEnergyKWh, 4) + ",";
  jsonResponse += "\"rssi\":" + String(WiFi.RSSI()) + ",";
  jsonResponse += "\"uptime\":" + String(now / 1000);
  jsonResponse += "}";
  
  sendCORSHeaders();
  server.send(200, "application/json", jsonResponse);
  
  digitalWrite(LED_PIN, LOW);
}

// REST Endpoint: Toggle Light Bulb Relay
void handleToggleAppliance() {
  digitalWrite(LED_PIN, HIGH);
  
  String appId = server.arg("id");
  bool nextState = false;
  
  if (appId == "app-bulb") {
    // Toggle bulb relay
    nextState = !digitalRead(BULB_RELAY_PIN);
    digitalWrite(BULB_RELAY_PIN, nextState ? HIGH : LOW);
    Serial.printf("Bulb relay toggled via HTTP to: %s\n", nextState ? "ON" : "OFF");
  }
  
  String jsonResponse = "{";
  jsonResponse += "\"status\":\"success\",";
  jsonResponse += "\"id\":\"" + appId + "\",";
  jsonResponse += "\"isOn\":" + String(nextState ? "true" : "false");
  jsonResponse += "}";
  
  sendCORSHeaders();
  server.send(200, "application/json", jsonResponse);
  
  digitalWrite(LED_PIN, LOW);
}

// Handle OPTIONS requests (preflight check by web browsers)
void handlePreflight() {
  sendCORSHeaders();
  server.send(204);
}

void setup() {
  Serial.begin(115200);
  
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, LOW);
  
  // Configure bulb relay pin
  pinMode(BULB_RELAY_PIN, OUTPUT);
  digitalWrite(BULB_RELAY_PIN, LOW); // Start with light OFF
  
  // Configure Analog ADC pins
  analogReadResolution(12); // Sets 12-bit ADC (0 - 4095)
  
  // Configure Wi-Fi mode as both Access Point and Station
  WiFi.mode(WIFI_AP_STA);
  
  // 1. Start Access Point
  WiFi.softAP(ap_ssid, ap_password);
  Serial.println("");
  Serial.println("=========================================");
  Serial.println("Access Point Mode Activated!");
  Serial.print("Connect to Wi-Fi: ");
  Serial.println(ap_ssid);
  Serial.print("Wi-Fi Password:   ");
  Serial.println(ap_password);
  Serial.print("AP IP Address:    ");
  Serial.println(WiFi.softAPIP()); // Usually 192.168.4.1
  Serial.println("=========================================");
  
  // 2. Connect to Station Hotspot (rahu)
  Serial.println("");
  Serial.print("Connecting to local Hotspot: ");
  Serial.println(ssid);
  WiFi.begin(ssid, password);
  
  // Attempt to connect for 10 seconds, then fallback if not found
  unsigned long startAttemptTime = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - startAttemptTime < 10000) {
    digitalWrite(LED_PIN, HIGH);
    delay(100);
    digitalWrite(LED_PIN, LOW);
    delay(100);
    Serial.print(".");
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("");
    Serial.println("Successfully linked to hotspot!");
    Serial.print("Hotspot Device IP: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("");
    Serial.println("Hotspot not found. Operating in standalone AP mode.");
  }
  
  // Flash LED 3 times to confirm setup boot
  for (int i = 0; i < 3; i++) {
    digitalWrite(LED_PIN, HIGH);
    delay(100);
    digitalWrite(LED_PIN, LOW);
    delay(100);
  }

  // Setup Web Server API Endpoints with CORS support
  server.on("/api/telemetry", HTTP_GET, handleGetTelemetry);
  server.on("/api/toggle", HTTP_GET, handleToggleAppliance);
  
  // Pre-flight router matching
  server.on("/api/telemetry", HTTP_OPTIONS, handlePreflight);
  server.on("/api/toggle", HTTP_OPTIONS, handlePreflight);
  
  server.begin();
  Serial.println("ESP32 HTTP API Web Server running on Port 80");
  
  lastEnergyCalcTime = millis();
}

void loop() {
  server.handleClient();
}
