const events = require("./event_details.json");
const references = require("./references.json");


// Task 1

function colorFreqByMonth(data, targetMonths) {
  const result = {};

  // initialize color format
  for (const month of targetMonths)
    result[month] = { RED: 0, BLUE: 0, GREEN: 0 };

  // add color count to month if in "targetMonths" array
  for (const obj of data) {
    const yearMonth = obj.date.substring(0, 7);
    if (targetMonths.includes(yearMonth)) result[yearMonth][obj.color] += 1;
  }

  // Format result
  const formattedResult = {};
  let formattedKey;
  for (const [month, colors] of Object.entries(result)) {
    formattedKey = `color_freq_${month.replace("-", "_")}`;
    formattedResult[formattedKey] = colors;
  }

  return formattedResult;
}


// Task 2

function mapEventsToReferences(events, references) {
  const mappedEvents = [];

  references.forEach(ref => {
    const { name } = ref;
    const idType = ref.id_a ? 'id_a' : 'id_b'; // evaluate id_a or id_b
    const idVal = ref[idType];
    
    const matchingEvent = events.find(event => event[idType] === idVal);
    
    if (matchingEvent) {
      const newEvent = {
        [idType]: idVal,
        date: matchingEvent.date,
        value: matchingEvent.value,
        color: matchingEvent.color,
        name: name
      };
      
      mappedEvents.push(newEvent);
    }
  });

  // const testEvent = {                        // testing event
  //   id_a: 1234567,
  //   date: '2024-01-01',
  //   value: 5,
  //   color: "RED",
  //   name: "A"
  // }
  // mappedEvents.push(testEvent)
  
  return mappedEvents;
}

// 1a
function sumEventVal(data) {
  if (data.length === 0) return null;
  
  let sum = 0;
  for (const obj of data) sum += obj.value;

  return sum;
}

// 1b
function findEarliestDate(data) {
  if (data.length === 0) return null;

  const earliestDate = data.reduce((earliest, event) => 
    event.date < earliest ? event.date : earliest, 
    data[0].date
  );
  
  // Find all events with the earliest date
  const earliestDateEvents = data.filter(event => event.date === earliestDate);  

  // Alphabetical filter
  const earliestName = earliestDateEvents.reduce((earliest, event) => 
    event.name < earliest.name ? event : earliest
  );
  
  return earliestName.name;
}
function findMinVal(data) {
  if (data.length === 0) return null;

  const minVal = Math.min(...data.map(event => event.value));
  
  // Find all events with the minimum value
  const eventsWithMinValue = data.filter(event => event.value === minVal);
  
  // Alphabetical filter
  const earliestName = eventsWithMinValue.reduce((earliest, event) => 
    event.name < earliest.name ? event : earliest
  );
  
  return earliestName.name;
}

// 1c
function moreThan25(data) {
  if (data.length === 0) return null;

  return data
    .filter(event => event.value > 25)
    .map(event => event.name);
}

const targetMonths = ["2024-06", "2025-03"];
const referencedEvents = mapEventsToReferences(events, references);

const solution = 
{
  "task1": colorFreqByMonth(events, targetMonths),
  "task2": {
    "sum_value": sumEventVal(referencedEvents),
    "earliest_date_name": findEarliestDate(referencedEvents),
    "min_value_name": findMinVal(referencedEvents),
    "high_value_names": moreThan25(referencedEvents)
  }
}

console.log(solution);
