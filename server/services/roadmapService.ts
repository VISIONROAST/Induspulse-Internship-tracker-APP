import { ai } from '../geminiClient.ts';
import type { UserProfile } from '../types.ts';

export interface RoadmapLevel {
  levelNumber: number;
  title: string;
  theme: string;
  estimatedDuration: string;
  skills: string[];
  projects: string[];
  suggestedCertifications: string[];
  tools: string[];
}

export interface PersonalizedRoadmap {
  branch: string;
  targetRole: string;
  levels: RoadmapLevel[];
  industryInsights: string;
}

export async function generateLearningRoadmap(
  profile: UserProfile,
  targetDomain = 'Industry 4.0 & Smart Manufacturing'
): Promise<PersonalizedRoadmap> {
  const prompt = `You are a Principal Industrial Systems & Manufacturing Education Director.
Generate a structured 5-level technical learning roadmap tailored for:
Student Branch: ${profile.branch} (${profile.year})
Target Industry Domain: ${targetDomain}
Current Skills: ${profile.skills.join(', ')}
Interests: ${profile.interests.join(', ')}

Return a JSON object conforming exactly to this structure:
{
  "branch": "${profile.branch}",
  "targetRole": "${targetDomain}",
  "industryInsights": "2-3 sentences on the current hiring demand in this manufacturing domain.",
  "levels": [
    {
      "levelNumber": 1,
      "title": "Level Title (e.g., Foundations of Computing & Quality)",
      "theme": "Core Theme",
      "estimatedDuration": "6-8 Weeks",
      "skills": ["Skill1", "Skill2", "Skill3"],
      "projects": ["Concrete hands-on project idea 1", "Project 2"],
      "suggestedCertifications": ["Free or recognized certification name"],
      "tools": ["Tool1", "Tool2"]
    }
  ]
}

Provide all 5 levels (Level 1 to Level 5: Foundations -> Sensor/IoT/Hardware -> Core Automation/PLC/Control -> Advanced Analytics & Digital Twins -> Industrial AI & Autonomous Systems).
Output pure JSON only.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    if (parsed.levels && Array.isArray(parsed.levels)) {
      return parsed;
    }
  } catch (err) {
    console.warn('Failed to parse dynamic roadmap, returning curated default:', err);
  }

  // Fallback curated 5-level standard industrial production roadmap
  return {
    branch: profile.branch || 'Industrial Production',
    targetRole: targetDomain,
    industryInsights:
      'The modern manufacturing sector is rapidly transitioning to software-defined automation and real-time plant telemetry. Industrial engineers with Python, PLC, and telemetry skills earn 40% higher compensation.',
    levels: [
      {
        levelNumber: 1,
        title: 'Industrial Computing & Quality Foundations',
        theme: 'Data-driven production basics',
        estimatedDuration: '6 Weeks',
        skills: ['Python Fundamentals', 'SQL Databases', 'Statistical Process Control (SPC)', 'Advanced Excel / Power BI'],
        projects: [
          'Scrap Rate & Defect Pareto Analysis Dashboard using SQL & Power BI',
          'Automated OEE (Overall Equipment Effectiveness) Calculator in Python',
        ],
        suggestedCertifications: ['Six Sigma White/Yellow Belt', 'Cisco Data Analytics Essentials'],
        tools: ['Python', 'PostgreSQL', 'Excel', 'Minitab'],
      },
      {
        levelNumber: 2,
        title: 'Sensors, Microcontrollers & Industrial Networking',
        theme: 'Plant floor physical data acquisition',
        estimatedDuration: '8 Weeks',
        skills: ['Arduino & ESP32', 'Sensor Interfacing (Temperature, Vibration, Current)', 'Modbus TCP / RTU', 'MQTT Protocol'],
        projects: [
          'Vibration-based Bearing Anomaly Monitor with ESP32 & MQTT',
          'Shop-floor Ambient Humidity & Machine Temperature Telemetry Node',
        ],
        suggestedCertifications: ['Cisco IoT Fundamentals', 'Siemens Digital Badge: IIoT Basics'],
        tools: ['Arduino IDE', 'Node-RED', 'Mosquitto MQTT', 'Wireshark'],
      },
      {
        levelNumber: 3,
        title: 'PLC Programming, SCADA & Motor Drives',
        theme: 'Core factory machine automation',
        estimatedDuration: '10 Weeks',
        skills: ['IEC 61131-3 Ladder Logic (LD)', 'Structured Text (ST)', 'SCADA / HMI Tag Binding', 'VFD Speed Control'],
        projects: [
          'Automated Bottle Filling & Capping Cell Simulation with Factory I/O',
          'Emergency Stop Safety Interlock & Alarm History HMI Screen',
        ],
        suggestedCertifications: ['Rockwell Automation Fundamentals', 'Schneider Electric PLC Certified Associate'],
        tools: ['OpenPLC', 'Codesys', 'Factory I/O', 'Siemens TIA Portal'],
      },
      {
        levelNumber: 4,
        title: 'Digital Twins, Simulation & MES',
        theme: 'Virtual plant simulation & MES integration',
        estimatedDuration: '10 Weeks',
        skills: ['Digital Twin Modeling', 'Plant Simulation (FlexSim/AnyLogic)', 'OPC-UA Protocol', 'Discrete Event Simulation'],
        projects: [
          'Bottleneck Analysis of an Automotive Assembly Line in FlexSim',
          'Real-time Machine Status Digital Shadow via OPC-UA Server',
        ],
        suggestedCertifications: ['Siemens Xcelerator Plant Simulation', 'Coursera Digital Manufacturing'],
        tools: ['FlexSim', 'NVIDIA Omniverse', 'Prosys OPC-UA', 'Blender / FreeCAD'],
      },
      {
        levelNumber: 5,
        title: 'Industrial AI, Computer Vision & Autonomous Operations',
        theme: 'AI-guided manufacturing intelligence',
        estimatedDuration: '12 Weeks',
        skills: ['Computer Vision Quality Inspection (YOLO/OpenCV)', 'Predictive Maintenance (Time-series LSTM)', 'Robotics (ROS2)'],
        projects: [
          'Surface Scratch & Weld Defect Detection Camera using Edge AI',
          'AGV Path Planning & Dynamic Obstacle Avoidance in Warehouse Layout',
        ],
        suggestedCertifications: ['Edge Impulse Certified ML on Edge', 'DeepLearning.AI AI for Manufacturing'],
        tools: ['OpenCV', 'PyTorch', 'TensorFlow Lite', 'ROS2'],
      },
    ],
  };
}
