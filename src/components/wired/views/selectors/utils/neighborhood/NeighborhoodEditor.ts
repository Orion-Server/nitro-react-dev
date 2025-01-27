import { imageBase64, spritesheet } from '../../../../../floorplan-editor/common/NeighborhoodResource';
import { FloorAction, HEIGHT_SCHEME } from '../../../../../floorplan-editor/common/Constants';
import { FloorplanEditor } from '../../../../../floorplan-editor/common/FloorplanEditor';
import { getScreenPositionForTile } from '../../../../../floorplan-editor/common/Utils';

export const DefaultFloor = {
    door: [5, 5],
    tiles: [
        [-2, -2],
        [-1, -2],
        [0, -2],
        [1, -2],
        [2, -2],
        [-2, -1],
        [-1, -1],
        [0, -1],
        [1, -1],
        [2, -1],
        [-2, 0],
        [-1, 0],
        [0, 0],
        [1, 0],
        [2, 0],
        [-2, 1],
        [-1, 1],
        [0, 1],
        [1, 1],
        [2, 1],
        [-2, 2],
        [-1, 2],
        [0, 2],
        [1, 2],
        [2, 2],
    ],
}

export class NeighborhoodEditor {
    static INSTANCE: NeighborhoodEditor = null;

    private tileSize: number = 24;
    private maxNumTilePerAxis: number = 11;
    private centerOffset: number = 120;

    private _tilemap: string[][];
    private _width: number;
    private _height: number;
    private _isPointerDown: boolean;
    private _doorLocation: { x: number, y: number };
    private _lastUsedTile: { x: number, y: number };
    private _renderer: CanvasRenderingContext2D;
    private _currentAction: FloorAction;

    private _image: HTMLImageElement;

    constructor() {
        const canvas = document.createElement('canvas')

        canvas.height = 141;
        canvas.width = 276;

        canvas.style.touchAction = 'none';

        this._renderer = canvas.getContext('2d');
        this._renderer.clearRect(0, 0, canvas.width, canvas.height);

        this._image = new Image();

        this._image.src = imageBase64;

        this._tilemap = [];
        this._doorLocation = { x: 0, y: 0 };
        this._width = 0;
        this._height = 0;
        this._isPointerDown = false;
        this._lastUsedTile = { x: -1, y: -1 };
        this._currentAction = FloorAction.SET;
    }

    public onPointerRelease(): void
    {
        this._isPointerDown = false;
    }

    public onPointerDown(event: PointerEvent): void
    {
        if(event.button === 2) return;

        const location = { x: event.offsetX, y: event.offsetY };

        this._isPointerDown = true;

        this.tileHitDetection(location, true);
    }

    public onPointerMove(event: PointerEvent): void
    {
        if(!this._isPointerDown) return;

        const location = { x: event.offsetX, y: event.offsetY };

        this.tileHitDetection(location, false);
    }

    private tileHitDetection(tempPoint: { x: number, y: number }, isClick: boolean = false): boolean {
        const mousePositionX = Math.floor(tempPoint.x);
        const mousePositionY = Math.floor(tempPoint.y);

        const tileWidth = this.tileSize;
        const tileHeight = this.tileSize / 2;

        for (let y = 0; y < this._tilemap.length; y++) {
            for (let x = 0; x < this._tilemap[y].length; x++) {
                const [tileStartX, tileStartY] = getScreenPositionForTile(x, y, this.centerOffset, this.tileSize);

                const centerX = tileStartX + tileWidth / 2;
                const centerY = tileStartY + tileHeight / 2;

                const dx = Math.abs(mousePositionX - centerX);
                const dy = Math.abs(mousePositionY - centerY);

                if (dx / (tileWidth / 2) + dy / (tileHeight / 2) <= 1) {
                    if (this._isPointerDown) {
                        if (isClick) {
                            this.onClick(x, y);
                        } else if (this._lastUsedTile.x !== x || this._lastUsedTile.y !== y) {
                            this._lastUsedTile.x = x;
                            this._lastUsedTile.y = y;
                            this.onClick(x, y);
                        }
                    }
                    return true;
                }
            }
        }

        return false;
    }

    private onClick(x: number, y: number): void
    {
        const tile = this._tilemap[y][x];
        const heightIndex = HEIGHT_SCHEME.indexOf(tile);

        let futureHeightIndex = 0;

        switch(this._currentAction)
        {
            case FloorAction.DOOR:
                this._doorLocation.x = x;
                this._doorLocation.y = y;

                this.renderTiles();
                return;
            case FloorAction.SET:
                futureHeightIndex = 1
                break;
            case FloorAction.UNSET:
                futureHeightIndex = 0;
                break;
        }

        if(futureHeightIndex === -1) return;

        if(heightIndex === futureHeightIndex) return;

        if(futureHeightIndex > 0)
        {
            if((x + 1) > this._width) this._width = x + 1;

            if((y + 1) > this._height) this._height = y + 1;
        }

        const newHeight = HEIGHT_SCHEME[futureHeightIndex];

        if(!newHeight) return;

        this._tilemap[y][x] = newHeight;

        this.renderTiles();
    }

    public renderTiles(): void
    {
        this.clearCanvas();

        for(let y = 0; y < this._tilemap.length; y++)
        {
            for(let x = 0; x < this.tilemap[y].length; x++)
            {
                const tile = this.tilemap[y][x];
                let assetName = tile;

                if(this._doorLocation.x === x && this._doorLocation.y === y) {
                    assetName = tile === "0"
                        ? FloorplanEditor.TILE_BLOCKED
                        : FloorplanEditor.TILE_DOOR;
                }

                const [ positionX, positionY ] = getScreenPositionForTile(x, y, this.centerOffset, this.tileSize);

                const asset = spritesheet.frames[assetName];

                this.renderer.drawImage(
                    this._image,
                    asset.frame.x,
                    asset.frame.y,
                    asset.frame.w,
                    asset.frame.h,
                    positionX,
                    positionY,
                    asset.frame.w,
                    asset.frame.h
                );
            }
        }
    }

    loadArray(array: { door: [number, number], tiles: [number, number][] }): void
    {
        this._doorLocation = { x: array.door[0], y: array.door[1] };

        this._tilemap = new Array(this.maxNumTilePerAxis)

        const tiles = array.tiles;

        for (let n = 0; n < tiles.length; n++) {
            const tile = tiles[n],
                tileOffsetX = tile[0] + this._doorLocation.x,
                tileOffsetY = tile[1] + this._doorLocation.y;

            if(this._tilemap[tileOffsetY] === undefined) {
                this._tilemap[tileOffsetY] = [];
            }

            this._tilemap[tileOffsetY][tileOffsetX] = "0";

            for (let n = 0; n < this.maxNumTilePerAxis; n++) {
                if(this._tilemap[n] === undefined) {
                    this._tilemap[n] = [];
                }

                for (let r = 0; r < this.maxNumTilePerAxis; r++) {
                    if(this._tilemap[n][r] === undefined) {
                        this._tilemap[n][r] = "x";
                    }
                }
            }
        }
    }

    getCurrentTilemapArray()
    {
        const tiles = [];

        for (var e = 0; e < this._tilemap.length; e++) {
            for (var n = 0; n < this._tilemap[e].length; n++) {
                if(this._tilemap[e][n] === "0") {
                    tiles.push([n - this._doorLocation.x, e - this._doorLocation.y]);
                }
            }
        }

        return {
            door: [ this._doorLocation.x, this._doorLocation.y ],
            tiles
        };
    }

    public clear(): void
    {
        this._tilemap = [];
        this._doorLocation = { x: -1, y: -1 };
        this._width = 0;
        this._height = 0;
        this._isPointerDown = false;
        this._lastUsedTile = { x: -1, y: -1 };
        this._currentAction = FloorAction.SET;
        this.clearCanvas();
    }

    public clearCanvas(): void
    {
        this.renderer.clearRect(0, 0, this._renderer.canvas.width, this._renderer.canvas.height);
    }

    public get renderer(): CanvasRenderingContext2D
    {
        return this._renderer;
    }

    public get tilemap(): string[][]
    {
        return this._tilemap;
    }

    public get doorLocation(): { x: number, y: number }
    {
        return this._doorLocation;
    }

    public set doorLocation(value: { x: number, y: number })
    {
        this._doorLocation = value;
    }

    public get currentAction(): FloorAction
    {
        return this._currentAction;
    }

    public set currentAction(value: FloorAction)
    {
        this._currentAction = value;
    }

    static get instance(): NeighborhoodEditor
    {
        if(!NeighborhoodEditor.INSTANCE) {
            NeighborhoodEditor.INSTANCE = new NeighborhoodEditor();
        }

        return NeighborhoodEditor.INSTANCE;
    }
}
