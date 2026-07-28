// function search() {
//     const query = document.getElementById('search-bar').value.toLowerCase();
//     const resultsContainer = document.getElementById('results');

//     if (query === 'cottagecore') {
//         resultsContainer.style.display = 'flex';

//         const items = [
          
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121301.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121400.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121504.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121556.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121811.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 122010.png' },
//         ];

//         resultsContainer.innerHTML = '';
//         items.forEach(item => {
//             const resultItem = document.createElement('div');
//             resultItem.className = 'result-item';

//             resultItem.innerHTML = `
//                 <img src="${item.imgSrc}" alt="Image">
//             `;

//             resultsContainer.appendChild(resultItem);
//         });
//     }
//     if (query === 'dress') {
//         resultsContainer.style.display = 'flex';

//         const items = [
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121301.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121400.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121504.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121556.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 121811.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 122010.png' },
           
//             { imgSrc: 'myimg/Screenshot 2024-07-14 144727.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 144843.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 145252.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 145448.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 145704.png' },
//             { imgSrc: 'myimg/Screenshot 2024-07-14 144506.png' },
//         ];

//         resultsContainer.innerHTML = '';
//         items.forEach(item => {
//             const resultItem = document.createElement('div');
//             resultItem.className = 'result-item';

//             resultItem.innerHTML = `
//                 <img src="${item.imgSrc}" alt="Image">
//             `;

//             resultsContainer.appendChild(resultItem);
//         });
//     }
//     else {
//         resultsContainer.style.display = 'none';
//     }
// }










function search() {
    const query = document.getElementById('search-bar').value.toLowerCase();
    const resultsContainer = document.getElementById('results');

    // Define items for each search query
    const itemsMap = {
        'cottagecore': [
            { imgSrc: 'myimg/Screenshot 2024-07-14 121301.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121400.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121504.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121556.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121811.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 122010.png' },
        ],
        'top': [
            { imgSrc: 'myimg/Screenshot 2024-07-14 121301.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121400.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121504.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121556.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121811.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 122010.png' },
        ],
        'accessories': [
            { imgSrc: 'myimg/Screenshot 2024-07-14 121301.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121400.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121504.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121556.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121811.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 122010.png' },
        ],
        'dress': [
            { imgSrc: 'myimg/Screenshot 2024-07-14 121301.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121400.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121504.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121556.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 121811.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 122010.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 144727.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 144843.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 145252.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 145448.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 145704.png' },
            { imgSrc: 'myimg/Screenshot 2024-07-14 144506.png' },
        ]
    };

    // Display the results if the query matches
    if (itemsMap[query]) {
        resultsContainer.style.display = 'flex';
        resultsContainer.innerHTML = '';  // Clear previous results

        itemsMap[query].forEach(item => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';

            resultItem.innerHTML = `<img src="${item.imgSrc}" alt="Image">`;
            resultsContainer.appendChild(resultItem);
        });
    } else {
        resultsContainer.style.display = 'none';  // Hide if no match found
    }
}


