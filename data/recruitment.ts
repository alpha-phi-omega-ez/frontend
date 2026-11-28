export const Semester = "Spring 2027";

interface Event {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
}

export const Events: Event[] = [
  {
    title: "Card Making",
    description: "Make cards for hospitalized children",
    date: "Thursday, January 14th, 2027",
    time: "5 pm to 7 pm",
    location: "Union Room 3202",
  },
  {
    title: "Resume Workshop",
    description:
      "Boost how your resume looks, or make one if you don't have one!",
    date: "Wednesday, January 20th, 2027",
    time: "6 pm to 7 pm",
    location: "Union Shelnutt Gallery 3606",
  },
  {
    title: "Bob Ross Night",
    description: "Paint along with Bob Ross and meet APO brothers",
    date: "Friday, January 22nd, 2027",
    time: "6 pm to 9 pm",
    location: "Union Room 3202",
  },
  {
    title: "Can Sorting - Mohawk Hudson Humane Society",
    description: "Sort cans at MHHS! Meet at the APO Office, Union 3420, at 1:30pm to drive over.",
    date: "Saturday, January 23rd, 2027",
    time: "2 pm to 4 pm",
    location: "Mohawk Hudson Humane Society",
  },
  {
    title: "Board Games, Hot Cocoa, and Cookies",
    description: "Join us for a night of fun and relaxation!",
    date: "Tuesday, January 26th, 2027",
    time: "7 pm to 9 pm",
    location: "Location TBA",
  },

  {
    title: "Welcome Dinner",
    description: "Join the Members of Alpha Phi Omega, a national service fraternity in welcoming the potential new members with a delicious meal!",
    date: "Friday, January 29th, 2027",
    time: "7 pm to 9 pm",
    location: "Union Shelnutt Gallery 3606",
  },
];
