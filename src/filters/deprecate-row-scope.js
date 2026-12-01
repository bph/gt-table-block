/**
 * Deprecation: tables saved by GT Table Block <= 0.2.0 without scope="row".
 *
 * Up to 0.2.0 the getSaveElement filter never reached the body/foot rows,
 * because core/table's save() wraps <tbody>/<tfoot> in an internal `Section`
 * component. So "Styled first column" tables were saved without scope="row"
 * on their first <td> cells. 0.2.1 fixes the walker, which changes the saved
 * markup, so those older tables need a deprecation to stay valid.
 *
 * The deprecation reuses core's own attributes and save(), wrapped in a
 * dedicated function. The getSaveElement filter (with-save-element.js)
 * recognises that wrapper via isLegacyNoRowScopeSave() and skips the
 * scope="row" walker, reproducing the 0.2.0 output. When it matches, the
 * block migrates silently and gains scope="row" the next time it is saved.
 *
 * Why the save function and not a custom flag: on registration WordPress
 * strips every deprecation key except attributes/supports/save/migrate/
 * isEligible/apiVersion, so a custom marker key would never reach the filter.
 */

import { addFilter } from '@wordpress/hooks';

const legacySaves = new WeakSet();

/**
 * Whether a block type's save() is the <= 0.2.0 (no scope="row") deprecation.
 *
 * @param {Object} blockType Block type passed to blocks.getSaveElement.
 * @return {boolean} True when saving for the legacy deprecation.
 */
export const isLegacyNoRowScopeSave = ( blockType ) =>
	legacySaves.has( blockType?.save );

addFilter(
	'blocks.registerBlockType',
	'gt-table-block/deprecate-missing-row-scope',
	( settings, name ) => {
		if ( name !== 'core/table' ) {
			return settings;
		}

		const coreSave = settings.save;
		const legacySave = ( props ) => coreSave( props );
		legacySaves.add( legacySave );

		const legacyNoRowScope = {
			attributes: settings.attributes,
			supports: settings.supports,
			save: legacySave,
		};

		return {
			...settings,
			deprecated: [ legacyNoRowScope, ...( settings.deprecated || [] ) ],
		};
	}
);
