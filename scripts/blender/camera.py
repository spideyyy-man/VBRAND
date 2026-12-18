# Regenerate: blender -b --python scripts/blender/camera.py -- public/models/camera.glb
import bpy, math, sys
bpy.ops.wm.read_factory_settings(use_empty=True)
out = sys.argv[sys.argv.index('--')+1]

def mat(name, col, metal, rough, emit=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = 3.0
    return m

BODY = mat('body', (0.03,0.031,0.034), 0.15, 0.5)
ALU  = mat('alu', (0.55,0.56,0.58), 1.0, 0.28)
RUB  = mat('rubber', (0.012,0.012,0.013), 0.0, 0.85)
GLASS= mat('glass', (0.02,0.03,0.05), 0.0, 0.03)
LIME = mat('lime', (0.55,1.0,0.12), 0.0, 0.4, emit=(0.55,1.0,0.12))
RED  = mat('tally', (1,0.05,0.03), 0.0, 0.4, emit=(1,0.05,0.03))

def bevel(o, w=0.02, seg=3):
    if not w: return
    m = o.modifiers.new('bv','BEVEL'); m.width=w; m.segments=seg; m.limit_method='ANGLE'
    bpy.context.view_layer.objects.active=o; o.select_set(True)
    bpy.ops.object.modifier_apply(modifier='bv'); o.select_set(False)

def box(name, size, loc, m, bw=0.02):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    o = bpy.context.object; o.name=name; o.scale=(size[0]/2,size[1]/2,size[2]/2)
    bpy.ops.object.transform_apply(scale=True)
    bevel(o,bw); o.data.materials.append(m); shade(o); return o

def cyl(name, r, depth, loc, m, axis='Y', verts=64, bw=0.006):
    rot = {'Y':(math.pi/2,0,0),'X':(0,math.pi/2,0),'Z':(0,0,0)}[axis]
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.object; o.name=name; bpy.ops.object.transform_apply(rotation=True)
    if bw: bevel(o,bw,2)
    o.data.materials.append(m); shade(o); return o

def shade(o):
    o.select_set(True); bpy.context.view_layer.objects.active=o
    bpy.ops.object.shade_auto_smooth(angle=math.radians(35)); o.select_set(False)

# Coordinates: -Y is forward (lens), Z up. Units ~ decimetres.
box('body', (1.0,1.6,1.05), (0,0,0), BODY, 0.04)
box('topplate', (0.7,1.2,0.06), (0,0.05,0.56), ALU, 0.01)
box('handle', (0.16,1.3,0.12), (0,0.05,0.84), RUB, 0.04)
for y in (-0.5,0.55): box('handlepost', (0.14,0.12,0.26), (0,y,0.68), ALU, 0.02)
box('sideplate', (0.04,1.3,0.8), (0.52,0,0), ALU, 0.012)
for i in range(6): box('vent%d'%i, (0.02,0.9,0.02), (-0.51,0.05,-0.3+i*0.1), RUB, 0.004)
box('screen', (0.04,0.5,0.34), (0.56,0.2,0.05), GLASS, 0.006)
box('screenbezel', (0.03,0.56,0.4), (0.545,0.2,0.05), RUB, 0.01)
box('mag', (0.8,0.5,0.8), (0,1.0,-0.02), BODY, 0.05)
box('battery', (0.7,0.24,0.55), (0,1.36,-0.05), RUB, 0.04)
box('baseplate', (0.8,1.9,0.08), (0,0.1,-0.58), ALU, 0.012)
for x in (-0.25,0.25): cyl('rod', 0.04, 2.6, (x,-0.4,-0.7), ALU, verts=24, bw=0)
# lens: mount, barrel with focus ring, front element
cyl('mount', 0.36, 0.12, (0,-0.86,0.0), ALU)
cyl('barrel', 0.3, 1.1, (0,-1.45,0.0), BODY)
cyl('focusring', 0.34, 0.22, (0,-1.3,0.0), RUB, verts=96)
for i in range(48):
    a = i/48*2*math.pi
    box('tooth', (0.02,0.2,0.03), (math.cos(a)*0.35,-1.3,math.sin(a)*0.35), RUB, 0.0).rotation_euler=(0,-a,0)
cyl('irisring', 0.33, 0.1, (0,-1.65,0.0), ALU)
cyl('limering', 0.336, 0.02, (0,-1.75,0.0), LIME, bw=0)
cyl('hood', 0.42, 0.24, (0,-2.08,0.0), BODY)
cyl('glass', 0.27, 0.02, (0,-2.0,0.0), GLASS, bw=0)
# matte box
# open matte box: four walls around the lens axis
box('mbtop', (1.1,0.55,0.05), (0,-2.47,0.42), BODY, 0.015)
box('mbbot', (1.1,0.55,0.05), (0,-2.47,-0.42), BODY, 0.015)
box('mbl', (0.05,0.55,0.84), (-0.53,-2.47,0), BODY, 0.015)
box('mbr', (0.05,0.55,0.84), (0.53,-2.47,0), BODY, 0.015)
box('mbback', (1.1,0.04,0.84), (0,-2.2,0), RUB, 0.0)
cyl('mbhole', 0.3, 0.06, (0,-2.2,0), GLASS, bw=0)
box('flagtop', (1.1,0.5,0.025), (0,-2.98,0.47), RUB, 0.006)
# evf
box('evfarm', (0.08,0.5,0.08), (-0.6,-0.3,0.4), ALU, 0.01)
cyl('evf', 0.12, 0.5, (-0.72,-0.05,0.4), BODY)
cyl('eyecup', 0.13, 0.12, (-0.72,0.25,0.4), RUB)
box('tally', (0.08,0.03,0.04), (0.3,-0.81,0.42), RED, 0.005)
box('limestripe', (0.012,1.2,0.012), (0.545,0,-0.42), LIME, 0)

# remove the dedicated matteinner overlap problem: keep; join by material groups for few draw calls
bpy.ops.object.select_all(action='SELECT')
bpy.context.view_layer.objects.active = bpy.data.objects['body']
bpy.ops.object.join()
o = bpy.context.object; o.name='CinemaCamera'
bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS')
o.location=(0,0,0)
print('TRIS', sum(len(p.vertices)-2 for p in o.data.polygons))
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_apply=True, export_draco_mesh_compression_enable=False, export_yup=True)
