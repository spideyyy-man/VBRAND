from PIL import Image, ImageStat
import sys, os

for path in __import__('sys').argv[1:]:
    im = Image.open(path).convert('L')
    w, h = im.size
    # split into left 55% (content column) and right 45% where 3D should sit
    left = im.crop((0, 0, int(w * 0.55), h))
    right = img = im.crop((int(w * 0.55), 0, w, h))
    import numpy as np
    a = numpy.array(im)
    l = a[:, : int(w * 0.55)]
    r = arr = a[:, int(w * 0.55):]
    print(f"{__import__('os').path.basename(__import__('sys').argv[1]) if len(__import__('sys').argv)>1 else ''} { __import__('os').path.basename(__file__)}")
print('ok')
