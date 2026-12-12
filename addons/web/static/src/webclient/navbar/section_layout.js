// Reserve the dropdown width only when the sections cannot all fit.
const MORE_MENU_WIDTH = 46;

/**
 * Return the length of the visible prefix. Use the same fractional widths for
 * both passes to avoid accumulating rounding errors on zoomed displays.
 * @param {number[]} widths Section widths in DOM order, excluding "More".
 * @param {number} availableWidth
 * @returns {number}
 */
export function getVisibleSectionCount(widths, availableWidth) {
    if (widths.reduce((sum, width) => sum + width, 0) <= availableWidth) {
        return widths.length;
    }
    let used = MORE_MENU_WIDTH;
    for (const [index, width] of widths.entries()) {
        used += width;
        if (used > availableWidth) {
            return index;
        }
    }
    return widths.length;
}
