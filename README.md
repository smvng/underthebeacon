# underthebeacon
## just a temporary name (its prob not)
<small>can you tell this was made by a minecraft modder?</small>

## installation
you need to get rojo and aftman first (via rokit or the recommended rojo vscode extension)\
run these two commands in your terminal to install all of the packages
```
aftman install
wally install
```
if you're using vscode you should install all of the workspace recommended extensions (search `@recommended`)

## building the game
run `npm run build`  to compile the whole project including subplaces once\
or `npm run watch` to recompile with each new change\
or you can just use the recommended roblox-ts vscode extension\
if for some reason the compilation is broken or incomplete, just delete your `/out` folder and it will be fully rebuilt (close rojo and roblox-ts and your ide if its gives a permission error)

## making cubes
1. export the cube model as .rbxmx (NOT .rbxm) and put it into `/assets/models/cube` (you can put it into any subfolder or create one)
2. to register it, create a new entry in `/shared/cube/CubeTypes.ts` for your cube
3. if you want it to have some custom behavior like another item, try copying that item's entry and change some parameters
4. if you want it to do something completely unique, create a new CubeType class (or copy one from `/src/shared/cube/cubes/...`), and then use it in your entry