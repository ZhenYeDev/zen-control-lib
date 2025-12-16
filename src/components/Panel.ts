import { Container, Graphics, FillGradient, Text } from 'pixi.js';
import { Button } from './Button';

export class Panel extends Container {
    private _graphic: Graphics;
    private readonly _width: number = 400;
    private readonly _height: number = 300;

    constructor() {
        super();

        // 1. 绘制面板背景
        this._graphic = new Graphics();

        // Gradient stroke
        const gradient = new FillGradient({
            end: { x: 1, y: 1 },
            colorStops: [
                { offset: 0, color: 0xff0000 }, // Red at start
                { offset: 0.5, color: 0x00ff00 }, // Green at middle
                { offset: 1, color: 0x0000ff }, // Blue at end
            ],
        });

        this._graphic.setFillStyle({
            color: 0xff0000,
        })
        this._graphic.setStrokeStyle({
            width: 2,
            fill: gradient,
        }); // 浅色边框
        this._graphic.roundRect(0, 0, this._width, this._height, 8);
        this._graphic.fill();
        this._graphic.stroke();
        this.addChild(this._graphic);

        // 2. 添加子组件：标题文本
        const title = new Text({
            text: "组件库面板",
            style: {
                fill: 0xecf0f1,
                fontSize: 20,
            }
        });
        title.x = this._width / 2;
        title.y = 20;
        title.anchor.set(0.5, 0);
        this.addChild(title);

        // 3. 添加子组件：按钮 (PixiButton)

        const confirmButton = new Button({
            text: '确认',
            onClick: () => {
                // 组件库内部逻辑或触发自定义事件
                console.log('确认按钮被点击！');
            },
        });

        confirmButton.x = 20;
        confirmButton.y = this._height - 60;
        this.addChild(confirmButton);
    }

    public get size() {
        return { width: this._width, height: this._height };
    }
}
