const gem = {
    _id: 'Global Unique ID',
    gemID: 'Unique For personals',
    name: "Blue Sapphire",
    weight: '',
    cost: '',
    pieces: 1,
    images: ['http://imageupload-location.com'],
    addedDate: '',
    createdAt: '',
    status: '',
    events: [add, edit, upgrade, remove]
}
// const purchase = {
//     _id:'',
//     type: 'Purchase',
//     cost: '450000',
//     weight: 4.2,
//     comment: 'description',
//     date:'',
//     createdAt:''
// }
const add = {
    _id: '',
    type: 'Add',
    cost: '450000',
    weight: 4.2,
    comment: 'description',
    images: [],
    date: '',
    createdAt: '',
    updateGem: () => {}
}
const edit = {
    _id: '',
    type: 'Edit',
    name: '',
    cost: '450000',
    weight: 4.2,
    comment: 'description',
    images: [],
    date: '',
    createdAt: '',
    updateGem: () => {}
}
const upgrade = {
    type: 'Upgrade',
    action: 'Cut | Heat | Polish | Recut',
    images: [],
    createdAt: '',
    cost: '4500',
    updateGem: () => {}

}
const remove = {
    type: 'Remove',
    createdAt: '',
    updateGem: () => {},
}