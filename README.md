# National Parks & Brews

## About

This is a tool which uses data from the NPS API and the OpenBreweryDB API to provide user's a list of National Parks and a list of breweries within 40 miles of each park.

When I saw these two datasets, I was reminded of the many occassions where I spent a wonderful time hiking at a national or state park and then finished the day off at a craft brewery. Going to school in Colorado where there always seems to be a brewery a stone's throw away from every park, doing things like this was easy. After spending a few years living in Austin, Texas, I realized when I was not surrounded by the hiking and craft beer culture I did things like that less often. Visiting National Parks from Austin involved a lot more planning (the closest one was a 7 hour drive) and whenever I managed to do it I always sought out local breweries to visit after hiking. The culture of both hiking and craft beer meld together very well and I feel both encourage deepening existing connections and forming new ones.

The 'home' page of the app encourages users to explore all the National Parks and shares how many craft breweries are nearby. Depending on how many different breweries one is looking to try, they can decide which park they'd like to visit and go to the details page to get more about the park and the local breweries. My hope for the app is that it encourages people to go on trips with friends or to make new friends through appreciation of the beauty of our National Parks and a mutual love of craft beer.

## Areas for Improvement

### Maps & Planning

A major feature I'd like to add with more time is a map view. It would show a map of the US with markers for every National Park and include how many breweries are nearby. I actually pictured this being the main view user's would see on the homepage with the list of parks either being off to the side or behind some toggle to turn off the map view.

User's could then also plan trips or routes by connecting parks and breweries, trips could be saved or shared.

### Social Features

The main thing I'd like to add are more social forward features. I think the real ability of this app to foster human connection and participation virtually would be in user's sharing their experiences, sharing plans of what parks and breweries they are going to visit, or even sharing recommended pairings of hikes and beers.

### Include State Parks

I investigated creating the app for Colorado State Parks instead of National Parks but was unable to find a dataset that would've provided the information needed to do that like the NPS API. It would be a cool enhancement to include both State and National Parks in this app.

### Hike focused data and smart suggestions

The initial idea was more specific to pairing specific hikes with one or more breweries, but the NPS API didn't provide consistent enough data about the available hikes to make this work. There are some options available that provide more data about specific hikes but for the time constraints of this project I just stuck with displaying what data I could get from the NPS API.

I wanted to display a list of hikes that was filtered based on difficulty, distance and estimated duration. For example,

- display easy/moderate 3-5 hour hikes for areas where there are a lot of walkable breweries
- pair a specific hike with one or more breweries and display the route on the park details page

### Technical Improvements

- Filtering the list of National Parks
- Caching responses from the NPS and OpenBreweryDB APIs
- Utilize React's Suspense functionality to display fallback content when loading

## Running Locally

System Requirements: Node.js 20.9 or later.

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```
