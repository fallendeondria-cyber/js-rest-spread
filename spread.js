function trackSightings(...animals) {
  animals.forEach(animal => console.log(animal));
}

const habitats = [...forestHabitats, ...savannahHabitats];

const updatedRhinoStatus = { ...rhinoStatus, population: 550 };

const lionCopy = { ...lionProfile, genetics: { diversity: "High" } };
