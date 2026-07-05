import cv2

cap = cv2.VideoCapture(0)

print("Press SPACE to take a photo, Q to quit")

count = 0
while True:
    ret, frame = cap.read()
    cv2.imshow("Camera", frame)
    
    key = cv2.waitKey(1)
    if key == 32:  # SPACE
        filename = f"photo_{count}.jpg"
        cv2.imwrite(filename, frame)
        print(f"Saved {filename}")
        count += 1
    elif key == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()