// pixi-component-lib/src/components/PixiPanel.ts

import * as PIXI from 'pixi.js';
import { Button } from './Button';

/**
 * 容纳UI控件的面板组件。
 */
export class Surface extends PIXI.Container {
    private _graphic: PIXI.Graphics;
    private readonly _width: number = 800;
    private readonly _height: number = 600;

    constructor() {
        super();

        // 1. 绘制面板背景
        this._graphic = new PIXI.Graphics();
        this._graphic.beginFill(0x2c3e50); // 深色背景
        this._graphic.lineStyle(2, 0xecf0f1, 1); // 浅色边框
        this._graphic.drawRect(0, 0, this._width, this._height);
        this._graphic.endFill();
        this.addChild(this._graphic);

        // 2. 添加子组件：标题文本
        const title = new PIXI.Text('组件库面板', {
            fill: 0xecf0f1,
            fontSize: 20,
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
