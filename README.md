# underthebeacon
## just a temporary name (its prob not)

can you tell this was made by a minecraft modder?\
you should install all of the recommended extensions

## building the game
you can use `npm run build` or `npm run watch` to compile the whole project including subplaces\
or you can just use the roblox-ts extension

## making cubes
export the cube model as .rbxmx (NOT .rbxm) and put it into `src/assets/models/cube` (you can put it into any subfolder or create one)\
to register it, create a new entry in `src/shared/cube/CubeTypes.ts` for your cube\
if you want it to have some custom behavior like another item, try copying that item's entry and change some parameters\
if you want it to do something completely unique, create a new CubeType class (or copy one from `src/shared/cube/cubes/...`), and then use it in your entry