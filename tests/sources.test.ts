import * as assert from 'assert';
import { depositSources } from '../sources';
import { strategicResources } from '../Resources';

describe('depositSources', () => {
  it('has each strategic resource once, with somewhere to be and an amount', () => {
    assert.deepStrictEqual(
      new Set(depositSources.map(({ resource }) => resource)),
      new Set(strategicResources)
    );
    assert.strictEqual(depositSources.length, strategicResources.length);

    depositSources.forEach(({ amount: [least, most], spacing, terrains }) => {
      assert.ok(terrains.length > 0);
      assert.ok(spacing > 1);
      assert.ok(least > 0 && most >= least);
    });
  });
});
