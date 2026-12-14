import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingSummary,
  createInitialQuoteState,
  getNextStep,
  getPrevStep,
  isValidBelgianPostcode,
  lookupPostcodeFallback,
  mapHeroServiceToModalConfig,
} from './booking';

test('validates 4-digit Belgian postcodes', () => {
  assert.equal(isValidBelgianPostcode('9000'), true);
  assert.equal(isValidBelgianPostcode(' 2800 '), true);
  assert.equal(isValidBelgianPostcode('900'), false);
  assert.equal(isValidBelgianPostcode('90000'), false);
  assert.equal(isValidBelgianPostcode('abcd'), false);
});

test('looks up Belgian fallback city names from postcode', () => {
  assert.equal(lookupPostcodeFallback('9000'), 'Gent');
  assert.equal(lookupPostcodeFallback('3000'), 'Leuven');
  assert.equal(lookupPostcodeFallback('2000'), 'Antwerpen');
  assert.equal(lookupPostcodeFallback('9999'), null);
  assert.equal(lookupPostcodeFallback('123'), null);
});

test('maps hero service selection to modal addon flags', () => {
  assert.deepEqual(mapHeroServiceToModalConfig('Schoorsteenvegen'), {
    service: 'Schoorsteenvegen',
    inspectie: false,
    dakgoten: false,
  });
  assert.deepEqual(mapHeroServiceToModalConfig('Vegen + Inspectie'), {
    service: 'Schoorsteenvegen',
    inspectie: true,
    dakgoten: false,
  });
  assert.deepEqual(mapHeroServiceToModalConfig('Vegen + Inspectie + Goten'), {
    service: 'Schoorsteenvegen',
    inspectie: true,
    dakgoten: true,
  });
});

test('navigates steps properly for Schoorsteenvegen vs other services', () => {
  assert.equal(getNextStep(1, 'Schoorsteenvegen'), 2);
  assert.equal(getNextStep(2, 'Schoorsteenvegen'), 3);
  assert.equal(getNextStep(3, 'Schoorsteenvegen'), 4);
  assert.equal(getNextStep(4, 'Schoorsteenvegen'), 5);

  assert.equal(getNextStep(1, 'Daklekkage herstellen'), 4);
  assert.equal(getPrevStep(4, 'Daklekkage herstellen'), 1);
  assert.equal(getPrevStep(4, 'Schoorsteenvegen'), 3);
  assert.equal(getPrevStep(2, 'Schoorsteenvegen'), 1);
});

test('builds booking summary with fuel, extras, and formatted address', () => {
  const state = createInitialQuoteState();
  state.fuel = 'Pelletkachel';
  state.goten = true;
  state.inspectie = true;
  state.contact = {
    postcode: '9000',
    gemeente: 'Gent',
    straat: 'Kerkstraat',
    nr: '12',
    bus: 'A',
    naam: 'Jan Peeters',
    tel: '0470 12 34 56',
    email: 'jan@voorbeeld.be',
  };

  const summary = buildBookingSummary(state);
  assert.equal(summary.dienstLabel, 'Schoorsteenvegen (Pelletkachel)');
  assert.deepEqual(summary.extras, [
    'Dakgoten reinigen (va. € 45)',
    'Inspectie schouw en dak (€ 125)',
  ]);
  assert.equal(summary.adresLabel, 'Kerkstraat 12 bus A, 9000 Gent');
});
