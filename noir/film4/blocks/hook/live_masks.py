# Per-frame cut-out masks of the two men, Short frames 582..640 (hook frames 71..129). Resumable: skips existing.
import os, sys
import torch, onnxruntime  # noqa: F401
import cv2
from PIL import Image
from rembg import new_session, remove

SRC = r"C:/Users/Asus/Videos/Kino/YouTube/download-rIVWVl/Dario Amodei, Sam Altman [X7lUh5rWJlI].mp4"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "cut", "live")
os.makedirs(OUT, exist_ok=True)
todo = [i for i in range(582, 641) if not os.path.exists(os.path.join(OUT, f"m{i}.png"))]
print("todo", len(todo), flush=True)
if todo:
    s = new_session("birefnet-general", providers=["CUDAExecutionProvider", "CPUExecutionProvider"])
    cap = cv2.VideoCapture(SRC)
    for i in todo:
        cap.set(cv2.CAP_PROP_POS_FRAMES, i)
        ok, fr = cap.read()
        up = cv2.resize(fr, (1080, 1922), interpolation=cv2.INTER_CUBIC)[1:1921]
        remove(Image.fromarray(up[:, :, ::-1]), session=s, only_mask=True).save(os.path.join(OUT, f"m{i}.png"))
        print("mask", i, flush=True)
print("ALL MASKS DONE", flush=True)
