import { expect } from 'chai';
import { normalize, denormalize } from '../../src/normalize/index.ts';
import { SearchResponse, ActionOptions } from '../../src/normalize/entities.ts';

/* eslint-env mocha */

describe('normalize/entities', () => {
	describe('SearchResponse', () => {
		it('should map task hits to tasks', () => {
			const res = normalize(SearchResponse)({
				task: [{ id: '1', name: 'Write report', l: '15' }],
				appt: [{ id: '2', name: 'Meeting', l: '10' }]
			});

			expect(res.tasks).to.have.length(1);
			expect(res.tasks[0]).to.include({ id: '1', name: 'Write report', folderId: '15' });
			expect(res.appointments).to.have.length(1);
			expect(res.task).to.equal(undefined);
		});
	});

	describe('ActionOptions', () => {
		it('should denormalize granteeType to gt', () => {
			expect(denormalize(ActionOptions)({ op: '!grant', granteeType: 'usr' })).to.include({
				op: '!grant',
				gt: 'usr'
			});
		});
	});
});
