import { Container, Graphics, Text } from 'pixi.js';

export interface ButtonOptions {
    text: string;
    width?: number;
    height?: number;
    color?: number;
    textColor?: number;
    onClick: () => void;
}

export class Button extends Container {
    private _graphics: Graphics;
    private _label: Text;
    private _options: ButtonOptions;

    constructor(options: ButtonOptions) {
        super();
        this._options = {
            width: 120,
            height: 40,
            color: 0x000000,
            textColor: 0xffffff,
            ...options,
        };

        this.interactive = true;

        this._graphics = new Graphics();
        this.addChild(this._graphics);

        this._label = new Text({
            text: this._options.text,
            style: {
                fontFamily: 'Arial',
                fill: this._options.textColor,
                fontSize: 18,
                align: 'center',
            }
        });
        this.addChild(this._label);

        this.redraw(this._options.color ?? 0x000000, this._options.textColor ?? 0xffffff);

        // 绑定事件
        this.on('pointertap', this._options.onClick);
        this.on('pointerover', () => {
            this.redraw(0xffffff, 0x000000);
        });
        this.on('pointerout', () => this.redraw(this._options.color ?? 0x000000, this._options.textColor ?? 0xffffff));
    }

    private redraw(color: number, foregroundColor: number) {
        const { width, height } = this._options;

        this._graphics.clear();
        this._graphics.roundRect(0, 0, width!, height!, 8);
        this._graphics.fill(color);

        this._label.style.fill = foregroundColor;
        this._label.x = width! / 2;
        this._label.y = height! / 2;
        this._label.anchor.set(0.5);
    }

    public setText(newText: string) {
        this._label.text = newText;
    }
}
