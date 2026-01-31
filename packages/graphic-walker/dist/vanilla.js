import React, { useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { createMemoryProvider } from './dataSourceProvider/memory';
import { DataSourceSegmentComponent } from './dataSource';
import { GraphicRenderer, GraphicWalker, TableWalker } from './root';
import PureRenderer from './renderer/pureRenderer';
function FullGraphicWalker(props) {
    const provider = useMemo(() => createMemoryProvider(), []);
    return (React.createElement(DataSourceSegmentComponent, { provider: provider, dark: props.dark, appearance: props.appearance, themeConfig: props.themeConfig, themeKey: props.themeKey, vizThemeConfig: props.vizThemeConfig, colorConfig: props.colorConfig, uiTheme: props.uiTheme }, (p) => {
        return React.createElement(GraphicWalker, { ...props, storeRef: p.storeRef, computation: p.computation, rawFields: p.meta, onMetaChange: p.onMetaChange });
    }));
}
const hasData = (props) => 'dataSource' in props || 'data' in props || 'computation' in props || 'rawFields' in props || 'fields' in props;
export function embedGraphicWalker(dom, props = {}) {
    if (!dom) {
        throw 'DOM element not found.';
    }
    if (hasData(props)) {
        createRoot(dom).render(React.createElement(GraphicWalker, { themeKey: "g2", ...props }));
        return;
    }
    createRoot(dom).render(React.createElement(FullGraphicWalker, { themeKey: "g2", ...props }));
}
export function embedGraphicRenderer(dom, props = {}) {
    if (!dom) {
        throw 'DOM element not found.';
    }
    createRoot(dom).render(React.createElement(GraphicRenderer, { themeKey: "g2", ...props }));
}
export function embedTableWalker(dom, props = {}) {
    if (!dom) {
        throw 'DOM element not found.';
    }
    createRoot(dom).render(React.createElement(TableWalker, { themeKey: "g2", ...props }));
}
export function embedPureRenderer(dom, props) {
    if (!dom) {
        throw 'DOM element not found.';
    }
    createRoot(dom).render(React.createElement(PureRenderer, { themeKey: "g2", ...props }));
}
//# sourceMappingURL=vanilla.js.map