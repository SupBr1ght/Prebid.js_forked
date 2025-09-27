# Overview

**Module Name**: Pechkur Bidder Adapter
**Module Type**: Bidder Adapter
**Maintainer**: pechkursaha@gmail.com

# Description

The **Pechkur Bid Adapter** is a custom Prebid.js adapter that display banner advertising  


# Test Parameters
```javascript
 // Banner adUnit
      var adUnits = [{
  code: 'adunit-code',
  mediaTypes: {
    banner: {
      sizes: [[300, 250]]
    }
  },
  bids: [{
    bidder: 'pechkur',
    params: {
      placementId: 12345
    }
  }]
}];
    
```
