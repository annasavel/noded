import cv2
import numpy as np

cap = cv2.VideoCapture(0)

def capture_and_classify():
    ret, frame = cap.read()
    if not ret:
        print("Camera failed")
        return

    # No warp — use raw frame directly
    # Run your Teachable Machine classifier on 'frame' here
    # e.g. send to your model as usual

    cv2.imshow("Board view", frame)
    cv2.waitKey(0)

capture_and_classify()
cap.release()
cv2.destroyAllWindows()