const AUCTION_PATH = 'http://prebid.pechkur.com/auction';
const BIDDER_CODE = "pechkur"
import { BANNER } from '../src/mediaTypes.js';
import { registerBidder } from '../src/adapters/bidderFactory.js';
export const spec = {
    code: BIDDER_CODE,
    supportedMediaTypes: [BANNER],
    /**
     * Validate if a bid request is correct return true if not return false
     * @param {Object} bid - return bid that we want to validate.
     * @returns {boolean} return true if placement id is exist
     * */
    isBidRequestValid: (bid) => {
        return !bid.params.placementId ? false : true
    },

    /**
     * returns a server request objects with payload
     * @param {BidRequest[]} validBidRequests
     * @return {ServerRequest} - A server request object to be sent to the Pechkur Bidder endpoint
     */
    buildRequests: function (validBidRequests, bidderRequest) {
        const payload = {
            // unique Id that prebid creates
            auctionId: bidderRequest.auctionId,
            // gathering all bids
            bidRequests: validBidRequests.map(bid => ({
                // unique Id particular bid request
                requestId: bid.bidId,
                // unique params to set for bids
                placementId: bid.params.placementId,
                // converts sizes array of arrays to string
                sizes: bid.sizes.map(size => size.join('x')).join(','),
                // code for banner
                gpid: bid.adUnitCode,
            })),
            pageUrl: bidderRequest.refererInfo.page

        };
        const payloadString = JSON.stringify(payload);
        return {
            method: 'POST',
            url: AUCTION_PATH,
            data: payloadString,
        };
    },
    interpretResponse: function (serverResponse) {
        const response = serverResponse.body;
        if (!response || !response.bids) {
            return [];
        }
        return response.bids.map(bid => ({
            requestId: bid.requestId,
            cpm: bid.cpm || 1.23,
            width: bid.width || 300,
            height: bid.height || 250,
            creativeId: bid.creativeId || 'demo-creative',
            dealId: bid.dealId || null,
            currency: bid.currency || 'USD',
            netRevenue: true,
            ttl: 300,
            referrer: bid.referrer || '',
            ad: bid.ad || '<div style="background:#eee;text-align:center;">Demo Ad</div>'
        }));
    }
};

// fabric that collect all specs
registerBidder(spec);