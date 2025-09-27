import { expect } from 'chai';
import { spec } from 'modules/PechkurBidAdapter.js';

const EXPECTED_ENDPOINT = 'http://prebid.pechkur.com/auction';

const DISPLAY_REQUEST = {
  bidder: 'pechkur',
  params: { placementId: 12345 },
  adUnitCode: 'adunit-code',
  sizes: [[300, 250]],
  bidId: 'add-id-777'
};

const BIDDER_REQUEST = {
  auctionId: 'abc',
  refererInfo: { page: 'http://example.com' }
};

describe('PechkurBidAdapter', function () {
  describe('isBidRequestValid', function () {
    it('should return true when there is placementId', function () {
      const bid = { params: { placementId: '123' } };
      expect(spec.isBidRequestValid(bid)).to.equal(true);
    });

    it('should return false when placementId is missing', function () {
      const bid = { params: {} };
      expect(spec.isBidRequestValid(bid)).to.equal(false);
    });
  });

  describe('buildRequests', function () {
    it('should make a POST request to the endpoint with correct data', function () {
      const request = spec.buildRequests([DISPLAY_REQUEST], BIDDER_REQUEST);
      const data = JSON.parse(request.data);

      expect(request.method).to.equal('POST');
      expect(request.url).to.equal(EXPECTED_ENDPOINT);
      expect(data.auctionId).to.equal('abc');
      expect(data.bidRequests[0].placementId).to.equal(12345);
      expect(data.bidRequests[0].sizes).to.equal('300x250');
    });
  });

  describe('interpretResponse', function () {
    it('should correctly interpret valid response', function () {
      const serverResponse = {
        body: {
          bids: [{
            requestId: '1',
            cpm: 2.5,
            width: 300,
            height: 250,
            creativeId: 'creative-123',
            currency: 'USD',
            ad: '<div>ad</div>'
          }]
        }
      };

      const result = spec.interpretResponse(serverResponse);
      expect(result).to.be.an('array').that.is.not.empty;
      expect(result[0].cpm).to.equal(2.5);
      expect(result[0].creativeId).to.equal('creative-123');
    });

    it('should return empty array for invalid response', function () {
      const serverResponse = { body: {} };
      const result = spec.interpretResponse(serverResponse);
      expect(result).to.deep.equal([]);
    });
  });
});
