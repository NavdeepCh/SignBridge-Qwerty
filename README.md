# SignBridge Qwerty

[Open the live app](https://navdeepch.github.io/SignBridge-Qwerty/) · [Browser source](docs/index.html)

Select **Letters**, wait for **Two-hand model ready**, start the camera and keep your wrists visible. Hold still, then choose Add sign or enable Auto-add. Lower hands briefly to repeat. A–Z test records predictions separately from the reference targets. The guide uses a different dataset, so poses can differ. Try Mirror or save personal examples if a pose is repeatedly wrong.

Numbers uses a one-hand 1–9 classifier. Teach zero manually. My words learns your own static poses from examples stored in this browser. It cannot translate moving signs or full sentences. Video is processed locally. Speech uses your browser's voice service.

## Models and checks

- A–Z uses the [two-hand model and scaler](https://github.com/nitibudania/real-time-isl-recognition/tree/90d7d8f31ea051ee67686b70f891740a46cbbe8e/models). The browser fetches pinned files, checks SHA-256, and reads numeric arrays without running Python pickle code. No license was verified for redistributing these weights.
- The tracker, [MaitreeVaria guide and secondary classifier](https://github.com/MaitreeVaria/Indian-Sign-Language-Detection) load from [SignBridge](https://github.com/NavdeepCh/SignBridge/tree/main/docs). Keep that deployment available. If the two-hand download fails, the status identifies the single-hand fallback.
- Run `node tests/alphabet.mjs` with Node 20+ and internet access. On 653 sampled rows of the upstream landmark data, 652 top predictions matched. At the app threshold, 638 matched, one was wrong and 14 were withheld. These rows may overlap training data. This checks the numerical port and does not estimate accuracy on new users.
- Serve locally with `python -m http.server 8080 -d docs` and open http://localhost:8080. GitHub Pages uses main and /docs.

## Original Team Qwerty project

# Real-Time Translation for Indian Sign Language to Text and Speech



### Smart India Hackathon 2024  
**Problem Statement ID**: 1716  
**Problem Statement Title**: Indian Sign Language to Text/Speech Translation  
**Team Name**: qwerty  

## Project Overview

This project aims to develop a real-time translation system for Indian Sign Language (ISL) to facilitate communication between ISL users and non-signers. The solution translates ISL gestures into text and synthesized speech, thereby promoting inclusivity and accessibility for the deaf and hard-of-hearing community.

## Demo


Click on the image below to watch the demo video on YouTube:

[![Watch the Demo Video](https://img.youtube.com/vi/dkGq1RpBeQM/0.jpg)](https://youtu.be/dkGq1RpBeQM)




## Table of Contents

- [Real-Time Translation for Indian Sign Language to Text and Speech](#real-time-translation-for-indian-sign-language-to-text-and-speech)
    - [Smart India Hackathon 2024](#smart-india-hackathon-2024)
  - [Project Overview](#project-overview)
  - [Demo](#demo)
  - [Table of Contents](#table-of-contents)
  - [Technical Approach](#technical-approach)
  - [Technologies Used](#technologies-used)
  - [Feasibility and Viability](#feasibility-and-viability)
  - [Impact and Benefits](#impact-and-benefits)
  - [Future Scope](#future-scope)
  - [Contributors](#contributors)

## Technical Approach

The system leverages deep learning and computer vision techniques to detect and interpret ISL gestures in real-time:

1. **Hand Detection and Tracking**: Utilizes YOLO and MediaPipe integrated with OpenCV to accurately detect and track hand movements.
2. **Gesture Classification**: Implements a CNN-based classifier using MobileNetV2 (TensorFlow and Keras) to recognize ISL gestures.
3. **Mapping to Text**: Translates recognized gestures into corresponding text output.
4. **Text-to-Speech Conversion**: Converts text into speech using gTTS, rendering audio via Pygame.

## Technologies Used

- **YOLO (You Only Look Once)**: For fast and efficient object detection.
- **MediaPipe**: For hand tracking and landmark detection.
- **OpenCV**: For real-time computer vision tasks.
- **TensorFlow & Keras**: Deep learning frameworks used to train the gesture classifier with MobileNetV2.
- **gTTS (Google Text-to-Speech)**: Converts text into speech.
- **Pygame**: Outputs audio for the synthesized speech.

## Feasibility and Viability

- **Feasibility**: The use of YOLO and CNNs for gesture recognition is achievable, though accuracy depends on training with a diverse dataset.
- **Challenges**:
  - **Accuracy**: Gesture recognition accuracy varies with background changes.
  - **Performance**: Real-time processing may experience delays.
  - **Integration**: Complex coordination among components.
- **Solutions**:
  - Train with varied backgrounds for better accuracy.
  - Use hardware acceleration and optimization to reduce latency.
  - Employ a modular design for smoother integration and maintenance.

## Impact and Benefits

This project holds the potential to significantly enhance communication for the deaf and hard-of-hearing community by translating ISL gestures into text and speech in real time.

- **Inclusivity**: Enables more inclusive interactions and social participation.
- **Access to Opportunities**: Broadens job prospects and educational access for ISL users.
- **Cost-Effective**: Reduces dependency on physical translation services.

## Future Scope
- Multi-Language Support: Extend translation to additional spoken languages.
- Improved Accuracy: Implement advanced models and larger datasets to increase recognition accuracy.
- Mobile App Version: Develop a mobile application to enhance accessibility and portability.

## Contributors
- [Yash Ogale](https://github.com/yashogale30)
- [Harsh Ogale](https://github.com/harshogale04)
- [Rudrakshi Kubde](https://github.com/RudrakshiKubde)


<div style="text-align: center;">
        
    Thank You !
</div>







