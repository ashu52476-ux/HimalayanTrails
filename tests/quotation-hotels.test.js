import {test} from 'node:test';
import assert from 'node:assert/strict';
import {emptyHotel,chooseHotel,chooseHotelRate,updateHotelStay,hotelCost,hotelIssue,customerHotels,hotelSummary,normalizeHotelItem,quoteSignoff,hotelPlace} from '../src/pages/quotationHotels.js';
const hotel={id:'sample',name:'Example Hotel',destination:'Shimla',rates:[{room:'Deluxe',plan:'MAP',amount:'2400',from:'2027-01-01',to:'2027-01-31',tax:'Included'},{room:'Deluxe',plan:'MAP',amount:'3200',from:'2027-02-01',to:'2027-02-28',tax:'Extra'}]};
test('date-appropriate room rate auto fills and override preserves master rate',()=>{
 const stay=chooseHotel({...emptyHotel(),rooms:2,nights:3},hotel,'2027-01-10');
 assert.equal(stay.rate,2400);assert.equal(stay.masterRate,2400);
 assert.equal(hotelCost(stay),14400);assert.equal(hotelIssue(stay),'');
 const override=normalizeHotelItem({...stay,rate:2100});
 assert.equal(override.quantity,6);assert.equal(hotelCost(override),12600);assert.equal(override.masterRate,2400);
 assert.equal(hotel.rates[0].amount,'2400');
});
test('missing or out-of-season prices never silently default to zero',()=>{
 const unpriced=chooseHotel(emptyHotel(),hotel,'2027-03-10');assert.equal(unpriced.rate,'');assert.ok(hotelIssue(unpriced));
 const pending=chooseHotel(emptyHotel(),hotel);assert.equal(pending.rate,'');
 const priced=updateHotelStay(pending,{checkIn:'2027-02-05'},hotel);assert.equal(priced.rate,3200);
 const crosses=chooseHotel({...emptyHotel(),nights:2},hotel,'2027-01-31');assert.equal(crosses.rate,'');
 const manuallySelected=chooseHotelRate(crosses,hotel.rates[0],0);assert.ok(hotelIssue(manuallySelected));
 assert.equal(hotelIssue(emptyHotel()),'');
});
test('customer accommodation never exposes supplier price or internal tax',()=>{
 const stay=chooseHotel(emptyHotel(),hotel,'2027-01-10');
 const publicHotels=customerHotels([{...stay,rate:1800,markup:25},{description:'Transport',rate:5000}]);
 assert.deepEqual(Object.keys(publicHotels[0]).sort(),['checkIn','destination','name','nights','plan','room','rooms']);
 const summary=hotelSummary(publicHotels[0]);assert.ok(summary.includes('Example Hotel'));assert.ok(summary.includes('Breakfast and dinner'));
 assert.ok(!summary.includes('1800'));assert.ok(!summary.includes('2400'));assert.equal(quoteSignoff.name,'Purvi Kashyap');
});

test('hotel location derives from master address or destination and can be edited',()=>{
 assert.equal(hotelPlace({address:'Near Kufri, Shimla, HP',destination:'Shimla'}),'Kufri');
 assert.equal(hotelPlace({address:'Mall Road, Manali, Himachal Pradesh',destination:'Other'}),'Manali');
 assert.equal(hotelPlace({address:'Unknown village lane',destination:'Other'}),'');
 assert.equal(hotelPlace({address:'Unrecognised street',destination:'Dharamshala'}),'Dharamshala');
 const stay=chooseHotel(emptyHotel(),{...hotel,address:'Kufri, Shimla'},'2027-01-10');
 assert.equal(stay.destination,'Kufri');
 const edited=normalizeHotelItem({...stay,destination:'Fagu'});
 assert.equal(customerHotels([edited])[0].destination,'Fagu');
 assert.equal(hotelCost(edited),2400);
});
