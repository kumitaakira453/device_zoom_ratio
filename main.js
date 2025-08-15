class Widget {
    /**
     * @param {string} title - タイトル
     * @param {() => string | number} getter - 値を返す関数
     * @param {HTMLElement} parent - 親要素
     */
    constructor(title, getter, parent) {
        this.title = title;
        this.getter = getter;
        this.parent = parent;

        this.div = document.createElement('div');
        this.div.id = crypto.randomUUID();
        parent.appendChild(this.div);

        this.render();
    }
    render() {
        const value = this.getter();
        this.div.innerHTML = `<b>${this.title}</b> ${value}`;
    }

    // 値を再評価して描画し直す
    update() {
        this.render();
    }
}

class MainDiv {
    constructor() {
        this.mainDiv = document.querySelector('.main');
        this.widgets = [];
        this.init();
    }

    init() {
        // 子Widgetを定義
        // this.widgets.push(
        //     new Widget(
        //         'デバイスの拡大率',
        //         () => window.devicePixelRatio.toFixed(2),
        //         this.mainDiv
        //     )
        // );
        // this.widgets.push(
        //     new Widget(
        //         '画面の横幅',
        //         () => window.outerWidth.toFixed(2),
        //         this.mainDiv
        //     )
        // );
        // this.widgets.push(
        //     new Widget(
        //         '画面の縦幅',
        //         () => window.outerHeight.toFixed(2),
        //         this.mainDiv
        //     )
        // );
        // this.widgets.push(
        //     new Widget(
        //         'INNERの横幅',
        //         () => window.innerWidth.toFixed(2),
        //         this.mainDiv
        //     )
        // );
        // this.widgets.push(
        //     new Widget(
        //         'INNERの縦幅',
        //         () => window.innerHeight.toFixed(2),
        //         this.mainDiv
        //     )
        // );
        // this.widgets.push(
        //     new Widget(
        //         'widthの拡大率',
        //         () =>
        //             (window.screen.width * window.devicePixelRatio) /
        //             (window.outerWidth / window.innerWidth) /
        //             80,
        //         this.mainDiv
        //     )
        // );
        // this.widgets.push(
        //     new Widget(
        //         'heightの拡大率',
        //         () =>
        //             (window.screen.height * window.devicePixelRatio) /
        //             (window.outerWidth / window.innerWidth) /
        //             60,
        //         this.mainDiv
        //     )
        // );
        this.widgets.push(
            new Widget(
                '下部までの高さ',
                () => {
                    const targetSection =
                        document.getElementById('detect-height');
                    const rect = targetSection.getBoundingClientRect();
                    return (window.innerHeight - rect.bottom).toFixed(2);
                },
                this.mainDiv
            )
        );

        // まとめてリスナー管理
        window.addEventListener('resize', () => {
            console.log('resize');
            this.updateAll();
        });
    }

    // 全Widgetを再評価
    updateAll() {
        this.widgets.forEach((w) => w.update());
    }
}

new MainDiv();
