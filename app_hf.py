from ultralytics import YOLO
import gradio as gr
import cv2

model = YOLO("best.pt")

def detect(image):
    results = model(image)
    result_img = results[0].plot()
    return result_img

interface = gr.Interface(
    fn=detect,
    inputs=gr.Image(type="numpy"),
    outputs=gr.Image(type="numpy"),
    title="Pothole Detection"
)

interface.launch()