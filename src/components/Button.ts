// pixi-component-lib/src/components/PixiButton.ts


import { Container, Graphics, Text } from 'pixi.js';

interface ButtonOptions {
    text: string;
    width?: number;
    height?: number;
    color?: number;
    textColor?: number;
    onClick: () => void;
}

/**
 * 可复用的 PixiJS 按钮组件。
 */
export class Button extends Container {
    private _graphics: Graphics;
    private _label: Text;
    private _options: ButtonOptions;

    constructor(options: ButtonOptions) {
        super();
        this._options = {
            width: 120,
            height: 40,
            color: 0x00000000,
            textColor: 0xFFFFFF,
            ...options,
        };

        this.interactive = true;

        this._graphics = new Graphics();
        this.addChild(this._graphics);

        this._label = new Text(this._options.text, {
            fill: this._options.textColor,
            fontSize: 18,
            align: 'center',
        });
        this.addChild(this._label);

        this.redraw(0xff0000);

        // 绑定事件
        this.on('pointertap', this._options.onClick);
        // this.on('pointerover', () => this.redraw(0x5588cc));
        // this.on('pointerout', () => this.redraw(this._options.color ?? 0xffffff));
    }

    private redraw(color: number) {
        const { width, height } = this._options;

        this._graphics.clear();
        this._graphics.roundRect(0, 0, width!, height!, 8);
        this._graphics.fill(color);

        this._label.x = width! / 2;
        this._label.y = height! / 2;
        this._label.anchor.set(0.5);
    }

    public setText(newText: string) {
        this._label.text = newText;
    }
}
