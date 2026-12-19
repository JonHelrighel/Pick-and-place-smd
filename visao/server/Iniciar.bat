@echo off
cd /d "%~dp0"
set PY=python
if exist venv\Scripts\python.exe set PY=venv\Scripts\python.exe
%PY% yolo_server.py --detector yolo --weights yoloe-11s-seg.pt --conf 0.1 --imgsz 1280 --comp-class "black rectangle,smd resistor" --pad-class "drawn rectangle"
pause
