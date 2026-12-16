'use strict';

const assert = require('assert');
const sinon = require('sinon');
const Configstore = require('configstore').default;
const createStats = require('../lib/stats');

describe('usage statistics', () => {
  it('initializes tracking using an existing client ID', () => {
    const has = sinon.stub(Configstore.prototype, 'has').returns(true);
    const get = sinon
      .stub(Configstore.prototype, 'get')
      .returns('a122a969-683b-4ca0-8509-e0376ecb908a');

    try {
      const stats = createStats(true, { number: 10 });
      assert.ok(stats.tracker);
      assert.ok(has.calledWith('clientID'));
      assert.ok(get.calledWith('clientID'));
    } finally {
      has.restore();
      get.restore();
    }
  });
});
