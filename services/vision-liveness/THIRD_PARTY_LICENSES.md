# Third-party components

| Component | Source | License | SHA-256 |
|---|---|---|---|
| MiniFASNetV1SE.onnx | [yakhyo/face-anti-spoofing](https://github.com/yakhyo/face-anti-spoofing/releases/tag/weights), converted from Minivision Silent Face Anti-Spoofing | Apache-2.0 | `ebab7f90c7833fbccd46d3a555410e78d969db5438e169b6524be444862b3676` |
| MiniFASNetV2.onnx | [yakhyo/face-anti-spoofing](https://github.com/yakhyo/face-anti-spoofing/releases/tag/weights), converted from Minivision Silent Face Anti-Spoofing | Apache-2.0 | `b32929adc2d9c34b9486f8c4c7bc97c1b69bc0ea9befefc380e4faae4e463907` |
| Widerface-RetinaFace.caffemodel | [Minivision Silent Face Anti-Spoofing](https://github.com/minivision-ai/Silent-Face-Anti-Spoofing) | Apache-2.0 | `d08338a2c207df16a9c566f767fea67fb43ba6fff76ce11e938fe3fabefb9402` |
| deploy.prototxt | [Minivision Silent Face Anti-Spoofing](https://github.com/minivision-ai/Silent-Face-Anti-Spoofing) | Apache-2.0 | `9fe2f141b4baee039ed9442da2833e216af40a6ff3e639e7b39258812bcda808` |
| face_detection_yunet_2023mar.onnx | [OpenCV Zoo — YuNet](https://github.com/opencv/opencv_zoo/tree/main/models/face_detection_yunet) | Apache-2.0 | `8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4` |
| face_recognition_sface_2021dec.onnx | [OpenCV Zoo — SFace](https://github.com/opencv/opencv_zoo/tree/main/models/face_recognition_sface) | Apache-2.0 | `0ba9fbfa01b5270c96627c4ef784da859931e02f04419c829e83484087c34e79` |

A copy of the Apache License 2.0 is included as `LICENSE-APACHE-2.0` in the service image and source tree.

The original PAD project warns that passive RGB liveness varies with camera and scene. The Ultra integration therefore starts in observation mode, treats failures as inconclusive, and requires per-camera calibration before any result is promoted to confirmed identity.

The OpenCV documentation publishes a cosine threshold of `0.363` for SFace on LFW. Ultra starts with a stricter `0.52` threshold plus a `0.08` separation from the runner-up and requires approved temporal liveness before returning an opaque identity reference.
