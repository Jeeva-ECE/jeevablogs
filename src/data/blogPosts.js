export const blogPosts = [
    {
        id: 'smart-crop-analyzer',
        title: 'Building a Smart Crop Analyzer with IoT & Machine Learning',
        excerpt: 'How we created an award-winning agricultural solution that uses NPK sensors and ML to help farmers make data-driven decisions.',
        date: '2023-12-15',
        readTime: '8 min read',
        category: 'IoT & Agriculture',
        image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800',
        content: `
## The Challenge

Indian farmers often struggle with understanding their soil composition and making informed decisions about which crops to plant. Traditional soil testing methods are expensive, time-consuming, and often inaccessible to small-scale farmers.

## Our Solution

We developed the **Smart Crop Analyzer**, an IoT-based system that provides real-time soil analysis and crop recommendations using machine learning.

![NPK Sensor Setup](https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800)
*NPK sensor integrated with ESP32 microcontroller*

### How It Works

1. **Data Collection**: NPK sensors measure Nitrogen, Phosphorus, and Potassium levels in the soil
2. **IoT Transmission**: ESP32 microcontroller sends data to cloud server via MQTT
3. **ML Processing**: Machine learning model analyzes soil composition patterns
4. **Recommendation**: System suggests optimal crops based on current soil conditions

### Technical Implementation

\`\`\`python
import numpy as np
from sklearn.ensemble import RandomForestClassifier

class CropPredictor:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100)
    
    def predict_crop(self, npk_values):
        # NPK values: [Nitrogen, Phosphorus, Potassium]
        prediction = self.model.predict([npk_values])
        return self.crop_mapping[prediction[0]]
\`\`\`

### Key Features

- **Real-time Monitoring**: Live soil nutrient tracking through web dashboard
- **Streamlit Interface**: User-friendly UI for farmers with minimal technical knowledge
- **Historical Data**: Track soil health trends over time
- **Multi-language Support**: Interface available in Tamil and Hindi

![Dashboard Screenshot](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800)
*Streamlit dashboard showing soil analysis*

## Results & Recognition

Our project won the **ARM Inventors Challenge 2023** with a cash prize of ₹50,000. The judges appreciated our practical approach to solving real agricultural problems.

### Impact Metrics

- 85% accuracy in crop prediction
- 40% reduction in soil testing costs for farmers
- Successfully tested on 50+ soil samples

## Lessons Learned

1. Field testing is crucial - lab conditions differ significantly from actual farms
2. User interface simplicity matters more than feature richness
3. Local language support dramatically increases adoption
4. Battery life optimization is critical for outdoor IoT devices

## Future Scope

We plan to integrate weather data and historical yield information to make even more accurate predictions. Additionally, we're exploring partnerships with agricultural cooperatives for wider deployment.

---

*This project was developed as part of my final year engineering project at K S Rangasamy College of Technology.*
    `
    },
    {
        id: 'ai-visual-inspection',
        title: 'Implementing AI-Powered Visual Inspection for Manufacturing',
        excerpt: 'Deep dive into building a computer vision system that achieved 98% defect detection accuracy in automotive manufacturing.',
        date: '2024-06-20',
        readTime: '10 min read',
        category: 'AI & Computer Vision',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
        content: `
## Introduction

Quality control in automotive manufacturing requires precise inspection of thousands of components daily. Human inspection is prone to fatigue and inconsistency. Our AI-powered visual inspection system addresses these challenges.

## System Architecture

![System Overview](https://images.unsplash.com/photo-1518770660439-4636190af475?w=800)
*High-level architecture of the inspection system*

### Components

1. **High-Resolution Camera**: Industrial camera for capturing component images
2. **YOLO v8 Model**: Real-time object detection for defect identification
3. **OpenCV Pipeline**: Image preprocessing and enhancement
4. **ROI Selection**: User-defined inspection regions

## YOLO Implementation

We chose YOLOv8 for its balance of speed and accuracy in real-time detection scenarios.

\`\`\`python
from ultralytics import YOLO

class DefectDetector:
    def __init__(self, model_path):
        self.model = YOLO(model_path)
        self.confidence_threshold = 0.75
    
    def detect_defects(self, frame, roi_coords):
        # Crop to ROI
        x1, y1, x2, y2 = roi_coords
        roi = frame[y1:y2, x1:x2]
        
        # Run inference
        results = self.model(roi)
        
        defects = []
        for detection in results[0].boxes:
            if detection.conf > self.confidence_threshold:
                defects.append({
                    'type': detection.cls,
                    'confidence': detection.conf,
                    'bbox': detection.xyxy
                })
        return defects
\`\`\`

### Region of Interest (ROI) Selection

![ROI Interface](https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800)
*Custom ROI selection interface*

The system allows operators to define specific regions for inspection:
- Click and drag to define rectangular ROIs
- Multiple ROIs per component type
- Save and load ROI configurations

## OpenCV Image Processing

Before feeding images to YOLO, we apply several preprocessing steps:

\`\`\`python
import cv2
import numpy as np

def preprocess_image(image):
    # Denoise
    denoised = cv2.fastNlMeansDenoisingColored(image, None, 10, 10, 7, 21)
    
    # Enhance contrast
    lab = cv2.cvtColor(denoised, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8,8))
    l = clahe.apply(l)
    enhanced = cv2.merge([l, a, b])
    enhanced = cv2.cvtColor(enhanced, cv2.COLOR_LAB2BGR)
    
    return enhanced
\`\`\`

## Training the Model

We trained our custom YOLO model on a dataset of 5,000+ labeled images covering:
- Surface scratches
- Dents and deformations
- Color inconsistencies
- Missing components
- Dimensional variations

### Dataset Statistics

| Defect Type | Training Images | Validation Images |
|------------|-----------------|-------------------|
| Scratches | 1,200 | 300 |
| Dents | 800 | 200 |
| Color Issues | 600 | 150 |
| Missing Parts | 400 | 100 |

## Results

- **98% Detection Accuracy**: Validated on 1,000+ test images
- **50% Reduction** in manual inspection time
- **Real-time Processing**: 30 FPS on industrial-grade GPU

![Results Visualization](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800)
*Detection results visualization dashboard*

## Challenges & Solutions

1. **Lighting Variations**: Implemented adaptive histogram equalization
2. **Camera Calibration**: Regular calibration protocol ensures consistency
3. **Edge Cases**: Continuous model retraining with new defect types

## Conclusion

AI-powered visual inspection significantly improves manufacturing quality control while reducing costs and human error. The system is now deployed and processing 500+ components daily.
    `
    },
    {
        id: 'home-automation-openhab',
        title: 'Building a Smart Home with OpenHAB: Complete Guide',
        excerpt: 'A comprehensive walkthrough of creating a smart home automation system using OpenHAB, MQTT, and IoT sensors.',
        date: '2024-03-10',
        readTime: '12 min read',
        category: 'IoT & Automation',
        image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800',
        content: `
## Why OpenHAB?

After evaluating several home automation platforms (Home Assistant, Domoticz, OpenHAB), I chose OpenHAB for its:
- Vendor-neutral approach
- Strong MQTT support
- Excellent mobile apps
- Active community

## System Architecture

![Architecture Diagram](https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800)
*Complete smart home architecture*

### Components Used

- **Raspberry Pi 4**: Central OpenHAB server
- **ESP32 Modules**: WiFi-enabled microcontrollers
- **DHT22 Sensors**: Temperature and humidity monitoring
- **PIR Sensors**: Motion detection
- **Smart Relays**: Device control
- **IP Camera**: Security monitoring

## Setting Up OpenHAB

### Installation

\`\`\`bash
# Install OpenHAB on Raspberry Pi
sudo apt-get update
sudo apt-get install openhab

# Install MQTT binding
sudo openhab-cli install mqtt
\`\`\`

### MQTT Configuration

MQTT (Message Queuing Telemetry Transport) provides lightweight messaging between devices:

\`\`\`yaml
# things/mqtt.things
Thing mqtt:broker:mosquitto "Mosquitto MQTT Broker" [
    host="localhost",
    port=1883,
    secure=false
]

Thing mqtt:topic:esp32_living_room "Living Room Sensors" (mqtt:broker:mosquitto) {
    Channels:
        Type number : temperature "Temperature" [
            stateTopic="home/livingroom/temperature"
        ]
        Type number : humidity "Humidity" [
            stateTopic="home/livingroom/humidity"
        ]
}
\`\`\`

## ESP32 Sensor Code

\`\`\`cpp
#include <WiFi.h>
#include <PubSubClient.h>
#include <DHT.h>

#define DHT_PIN 4
#define DHT_TYPE DHT22

DHT dht(DHT_PIN, DHT_TYPE);
WiFiClient espClient;
PubSubClient client(espClient);

void publishSensorData() {
    float temp = dht.readTemperature();
    float humidity = dht.readHumidity();
    
    char tempStr[8], humStr[8];
    dtostrf(temp, 1, 2, tempStr);
    dtostrf(humidity, 1, 2, humStr);
    
    client.publish("home/livingroom/temperature", tempStr);
    client.publish("home/livingroom/humidity", humStr);
}

void loop() {
    if (!client.connected()) {
        reconnect();
    }
    client.loop();
    publishSensorData();
    delay(5000);
}
\`\`\`

## Dashboard & UI

![OpenHAB Dashboard](https://images.unsplash.com/photo-1585146416120-f2f3c478a912?w=800)
*Custom OpenHAB dashboard*

### Creating a Sitemap

\`\`\`
sitemap home label="Smart Home" {
    Frame label="Living Room" {
        Text item=LivingRoom_Temperature
        Text item=LivingRoom_Humidity
        Switch item=LivingRoom_Light
        Switch item=LivingRoom_Fan
    }
    
    Frame label="Security" {
        Text item=MotionDetected
        Video url="http://camera.local/stream"
    }
}
\`\`\`

## Voice Control Integration

We integrated Google Home for voice commands using OpenHAB Cloud:

1. Link OpenHAB account with Google Home app
2. Expose items with voice control tags
3. Define conversational commands

## Security Considerations

- All MQTT communication over TLS
- Strong authentication for remote access
- Regular firmware updates
- Network segmentation for IoT devices

## Results

![Results](https://images.unsplash.com/photo-1585146416120-f2f3c478a912?w=800)
*System monitoring 24/7*

- **90% User Satisfaction** in usability testing
- **25% Energy Savings** through automated scheduling
- Seamless device integration across 15+ devices

## Future Enhancements

1. Machine learning for predictive automation
2. Solar panel integration for energy monitoring
3. Advanced security with facial recognition

---

*This project demonstrates skills applicable to industrial IoT and automation systems.*
    `
    },
    {
        id: 'rf-communication-system',
        title: 'Designing RF Communication Systems for Industrial Environments',
        excerpt: 'Technical deep-dive into building reliable RF communication for automotive production lines.',
        date: '2024-08-05',
        readTime: '7 min read',
        category: 'Embedded Systems',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        content: `
## The Challenge

Industrial environments pose unique challenges for wireless communication:
- Electromagnetic interference from machinery
- Metal structures causing signal reflections
- Need for reliable, low-latency data transmission
- Long-range requirements within factory floor

## RF Technology Selection

After analyzing various options, we selected **433MHz RF modules** for our application:

| Technology | Range | Interference Resistance | Power | Cost |
|-----------|-------|------------------------|-------|------|
| WiFi | Medium | Low | High | High |
| Bluetooth | Short | Medium | Low | Medium |
| 433MHz RF | Long | High | Low | Low |
| LoRa | Very Long | Very High | Low | Medium |

![RF Modules](https://images.unsplash.com/photo-1518770660439-4636190af475?w=800)
*RF transceiver and receiver modules*

## System Design

### Hardware Components

1. **Transmitter Module**: CC1101 433MHz transceiver
2. **Receiver Module**: Matching CC1101 module
3. **Arduino Nano**: Microcontroller for both ends
4. **Antenna**: Custom quarter-wave antenna for improved range

### Antenna Design

Optimal antenna length for 433MHz:

\`\`\`
λ = c/f = 3×10^8 / 433×10^6 = 0.69m

Quarter-wave antenna = λ/4 = 17.3cm
\`\`\`

## Error Correction Implementation

To ensure reliability, we implemented several error-correction mechanisms:

\`\`\`cpp
#include <CRC32.h>

struct DataPacket {
    uint8_t deviceId;
    uint8_t command;
    uint16_t value;
    uint32_t checksum;
};

bool validatePacket(DataPacket& packet) {
    CRC32 crc;
    crc.update(&packet, sizeof(DataPacket) - 4);
    return crc.finalize() == packet.checksum;
}

void sendWithRetry(DataPacket& packet, int maxRetries = 3) {
    // Calculate checksum
    CRC32 crc;
    crc.update(&packet, sizeof(DataPacket) - 4);
    packet.checksum = crc.finalize();
    
    for (int attempt = 0; attempt < maxRetries; attempt++) {
        radio.send((uint8_t*)&packet, sizeof(DataPacket));
        
        // Wait for acknowledgment
        if (waitForAck(100)) {  // 100ms timeout
            return;  // Success
        }
    }
    // Handle transmission failure
    handleError(TRANSMISSION_FAILED);
}
\`\`\`

### Protocol Design

Custom lightweight protocol for minimal overhead:

\`\`\`
+----------+----------+----------+----------+
| Device ID| Command  |  Value   | Checksum |
| (1 byte) | (1 byte) | (2 bytes)| (4 bytes)|
+----------+----------+----------+----------+
\`\`\`

## Testing & Optimization

### Signal Strength Testing

We conducted extensive testing across the factory floor:

![Testing Setup](https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800)
*Signal strength mapping across the factory*

### Results

- **95% Signal Accuracy** in high-interference environments
- **50m Range** through metallic obstacles
- **<50ms Latency** for control commands
- **99.9% Uptime** over 30-day stress test

## Interference Mitigation

Techniques used to combat EMI:

1. **Frequency Hopping**: Automatic channel switching on interference
2. **Shielded Enclosures**: Metal cases for electronics
3. **Signal Amplification**: Low-noise amplifiers for weak signals
4. **Error Correction**: CRC and retry mechanisms

## Applications

This RF system now controls:
- Production line status indicators
- Emergency stop signals
- Work station synchronization
- Quality checkpoint communication

## Lessons Learned

1. **Antenna placement matters**: Height and orientation significantly affect range
2. **Test in real conditions**: Lab tests don't reveal all interference issues
3. **Build in redundancy**: Critical systems need backup communication
4. **Document frequencies**: Avoid conflicts with existing wireless systems

---

*This project enhanced my understanding of embedded systems and industrial communication protocols.*
    `
    }
];

export const getBlogPostById = (id) => blogPosts.find(post => post.id === id);
