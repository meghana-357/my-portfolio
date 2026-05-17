export interface ProjectData {
  slug: string;
  title: string;
  period: string;
  tech: string[];
  description: string;
  architecture: string;
  datasetProcessing: string;
  challenges: string;
  codeSnippet: string;
  codeLanguage: string;
  gradient: string;
}

export const projectsData: ProjectData[] = [
  {
    slug: 'mental-health-bot',
    title: 'Mental Health Support Bot using NLP',
    period: '07/2025 - 09/2025',
    tech: ['Python', 'Flask', 'NLP', 'Cohere API', 'Sentiment Analysis'],
    description: 'An AI-powered mental health support system that analyzes user text to detect emotions like stress, anxiety, and depression. The system provides empathetic responses and crisis detection capabilities.',
    architecture: 'Built using Python and the Flask web framework. Secured with password hashing and session management. Integrated the Cohere API for NLP processing. The application follows a RESTful architecture with separate modules for authentication, sentiment analysis, and response generation.',
    datasetProcessing: 'Implemented tokenization, stop-word removal, and lemmatization to process user text before running sentiment analysis and intent recognition. Used NLTK and spaCy for text preprocessing. Applied TF-IDF vectorization for feature extraction and trained custom classifiers for emotion detection.',
    challenges: 'Handling the nuances of human emotion and ensuring crisis detection protocols accurately triggered without false positives. Balancing empathy in responses while maintaining appropriate boundaries. Implementing real-time processing without sacrificing accuracy.',
    codeSnippet: `from flask import Flask, request, jsonify
from flask_session import Session
import cohere_utils
import sentiment_analyzer

app = Flask(__name__)
app.config['SESSION_TYPE'] = 'filesystem'
Session(app)

@app.route('/api/chat', methods=['POST'])
def chat():
    """Handle user messages and return AI responses"""
    data = request.get_json()
    user_message = data.get('message', '')
    
    # Preprocess the message
    processed_text = sentiment_analyzer.preprocess(user_message)
    
    # Analyze sentiment and detect stress
    sentiment_score = sentiment_analyzer.analyze_sentiment(processed_text)
    stress_detected = sentiment_analyzer.detect_stress(processed_text)
    
    # Get AI response from Cohere
    bot_response = cohere_utils.get_bot_response(
        user_message,
        context={'sentiment': sentiment_score}
    )
    
    return jsonify({
        'response': bot_response,
        'stress_detected': stress_detected,
        'sentiment_score': sentiment_score
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)`,
    codeLanguage: 'python',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    slug: 'vehicle-anomaly-detection',
    title: 'Vehicle Anomaly Detection using Deep Learning & AI',
    period: '12/2025',
    tech: ['Python', 'YOLO', 'Computer Vision', 'OpenCV', 'Deep Learning'],
    description: 'A real-time traffic monitoring system that tracks vehicles and identifies abnormal behaviors like lane violations and wrong-direction movement. The system generates automated alerts to improve road safety.',
    architecture: 'Python, OpenCV, and YOLOv3/YOLOv4 architecture. Evaluated using a custom Flask dashboard for real-time visualization. The system processes video streams through a multi-stage pipeline: detection, tracking, behavior analysis, and alert generation.',
    datasetProcessing: 'Utilized traffic camera feeds with 1080p resolution at 30 FPS. Applied CNNs to detect and track vehicles, analyzing speed and lane position across frames. Implemented Kalman filtering for smooth tracking and optical flow for motion analysis. Trained on a custom dataset of 50,000+ annotated traffic scenarios.',
    challenges: 'Maintaining high FPS processing speeds on live video streams while accurately detecting complex anomalies like illegal lane changes in varying lighting conditions. Handling occlusions, shadows, and weather variations. Optimizing the model to run on edge devices with limited computational resources.',
    codeSnippet: `import cv2
import numpy as np

# Load YOLO model
net = cv2.dnn.readNet("yolov4.weights", "yolov4.cfg")
layer_names = net.getLayerNames()
output_layers = [layer_names[i - 1] for i in net.getUnconnectedOutLayers()]

# Initialize video capture
cap = cv2.VideoCapture("traffic_feed.mp4")

# Vehicle tracking dictionary
tracked_vehicles = {}

while True:
    ret, frame = cap.read()
    if not ret:
        break
    
    height, width, channels = frame.shape
    
    # Prepare frame for YOLO
    blob = cv2.dnn.blobFromImage(
        frame, 0.00392, (416, 416), (0, 0, 0), True, crop=False
    )
    net.setInput(blob)
    outs = net.forward(output_layers)
    
    # Process detections
    class_ids = []
    confidences = []
    boxes = []
    
    for out in outs:
        for detection in out:
            scores = detection[5:]
            class_id = np.argmax(scores)
            confidence = scores[class_id]
            
            if confidence > 0.5 and class_id in [2, 3, 5, 7]:  # Vehicle classes
                # Object detected
                center_x = int(detection[0] * width)
                center_y = int(detection[1] * height)
                w = int(detection[2] * width)
                h = int(detection[3] * height)
                
                # Rectangle coordinates
                x = int(center_x - w / 2)
                y = int(center_y - h / 2)
                
                boxes.append([x, y, w, h])
                confidences.append(float(confidence))
                class_ids.append(class_id)
    
    # Apply non-max suppression
    indexes = cv2.dnn.NMSBoxes(boxes, confidences, 0.5, 0.4)
    
    # Draw bounding boxes and detect anomalies
    for i in range(len(boxes)):
        if i in indexes:
            x, y, w, h = boxes[i]
            label = f"Vehicle {confidences[i]:.2f}"
            
            # Check for lane violations
            is_anomaly = detect_lane_violation(x, y, w, h, frame)
            color = (0, 0, 255) if is_anomaly else (0, 255, 0)
            
            cv2.rectangle(frame, (x, y), (x + w, y + h), color, 2)
            cv2.putText(frame, label, (x, y - 10), 
                       cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, 2)
    
    cv2.imshow("Traffic Monitor", frame)
    
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()`,
    codeLanguage: 'python',
    gradient: 'from-purple-500 to-pink-500',
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projectsData.map((project) => project.slug);
}
