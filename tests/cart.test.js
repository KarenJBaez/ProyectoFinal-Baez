import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCart,changeQuantity,subtotal} from '../js/carrito.js';
const products=[{id:1,category:'cocina',precio:180000},{id:2,category:'living'}];
test('preserves legacy quantities, rejects non-kitchen products, merges duplicates',()=>assert.deepEqual(normalizeCart([{id:'1',cantidad:2},{id:1,quantity:1},{id:2,quantity:2}],products),[{id:1,quantity:3}]));
test('increments, clamps and removes quantities',()=>{assert.deepEqual(changeQuantity([],1,1),[{id:1,quantity:1}]);assert.deepEqual(changeQuantity([{id:1,quantity:99}],1,1),[{id:1,quantity:99}]);assert.deepEqual(changeQuantity([{id:1,quantity:1}],1,-1),[]);});
test('subtotal uses catalog prices',()=>assert.equal(subtotal([{id:1,quantity:3}],products),540000));
test('invalid storage is recoverable',()=>assert.deepEqual(normalizeCart(null,products),[]));
