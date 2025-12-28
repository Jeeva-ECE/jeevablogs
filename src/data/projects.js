export const projects = [
    {
        id: 'smart-crop-analyzer',
        title: 'Smart Crop Analyzer',
        shortDesc: 'Intelligent agricultural solution using NPK sensors and ML to predict optimal crops for soil conditions.',
        fullDesc: `Developed an intelligent agricultural solution that predicts the most suitable crops for specific soil conditions using NPK (Nitrogen, Phosphorus, Potassium) sensor data. The system collects real-time soil nutrient readings through IoT-enabled sensors, processes the data using machine learning algorithms, and provides farmers with actionable crop recommendations. Integrated with a user-friendly interface for easy access to soil analysis reports and crop suggestions, helping optimize agricultural productivity.`,
        technologies: ['NPK Sensor', 'IoT', 'ML', 'Python', 'Streamlit'],
        outcome: 'Award-winning project at ARM Inventors Challenge 2023 with ₹50,000 prize',
        image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800',
        category: 'IoT & Agriculture',
        featured: true
    },
    {
        id: 'ai-visual-inspection',
        title: 'AI-Powered Visual Inspection System',
        shortDesc: 'Computer vision system for automotive component inspection using YOLO and OpenCV.',
        fullDesc: `Built a sophisticated computer vision system for automotive component inspection using YOLO object detection and OpenCV image processing. Designed a customizable interface allowing users to define specific regions of interest (ROI) for targeted defect analysis. The system processes real-time video feeds to identify manufacturing defects, surface anomalies, and quality issues with high precision. Integrated deep learning models ensure compliance with stringent automotive manufacturing standards.`,
        technologies: ['YOLO', 'OpenCV', 'Deep Learning', 'Python'],
        outcome: 'Achieved 98% defect detection accuracy and reduced manual inspection time by 50%',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
        category: 'AI & Computer Vision',
        featured: true
    },
    {
        id: 'home-automation-openhab',
        title: 'Home Automation using OpenHAB Server',
        shortDesc: 'Advanced home automation system with centralized device control and IoT sensors.',
        fullDesc: `Engineered an advanced home automation system using OpenHAB platform, enabling centralized control of household devices through smartphones, tablets, and voice assistants. Integrated security cameras and IoT sensors for real-time monitoring of home environment including temperature, humidity, and motion detection. Optimized system architecture for low-latency communication using MQTT protocol, demonstrating scalability suitable for industrial automation applications.`,
        technologies: ['OpenHAB', 'IoT', 'MQTT', 'Python'],
        outcome: 'Achieved 90% user satisfaction in prototype testing with seamless device integration',
        image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800',
        category: 'IoT & Automation',
        featured: true
    },
    {
        id: 'rf-communication-system',
        title: 'RF Communication for Local Network',
        shortDesc: 'Robust RF communication system for reliable wireless automotive control systems.',
        fullDesc: `Designed a robust RF (Radio Frequency) communication system for local networks, enabling reliable two-way wireless communication for automotive control systems. Utilized specialized transceivers and receivers with optimized antenna configurations to ensure signal integrity. Implemented advanced error-correction algorithms to enhance data integrity and minimize packet loss, supporting seamless connectivity for production line automation.`,
        technologies: ['RF', 'Arduino', 'Embedded Systems', 'C'],
        outcome: 'Achieved 95% signal accuracy in high-interference industrial environments',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        category: 'Embedded Systems',
        featured: false
    }
];

export const getProjectById = (id) => projects.find(p => p.id === id);
