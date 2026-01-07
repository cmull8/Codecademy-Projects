// Returns a random DNA base
const returnRandBase = () => {
  const dnaBases = ["A", "T", "C", "G"];
  return dnaBases[Math.floor(Math.random() * 4)];
};

// Returns a random single strand of DNA containing 15 bases
const mockUpStrand = () => {
  const newStrand = [];
  for (let i = 0; i < 15; i++) {
    newStrand.push(returnRandBase());
  }
  return newStrand;
};

const pAequorFactory = (specimenNum, dna) => {
  return {
    specimenNum: specimenNum,
    dna: dna,

    mutate() {
      const baseMutation = Math.floor(Math.random() * 15);
      //below is wrong
      return (this.dna[baseMutation] = returnRandBase());
    },

    compareDNA(pAeguor) {
      let numSame = 0;
      for (i = 0; i < pAeguor.dna.length; i++) {
        if (pAeguor.dna[i] === this.dna[i]) {
          numSame++;
        }
      }
      let percentSame = Math.floor((numSame / pAeguor.dna.length) * 100);
      return `Specimen #1 and specimen #2 have ${percentSame}% DNA in common.`;
    },

    willLikelySurvive() {
      let numBases = 0;
      for (i = 0; i < this.dna.length; i++) {
        if (this.dna[i] === "C" || this.dna[i] === "G") {
          numBases++;
        }
      }
      const percentBases = Math.floor((numBases / this.dna.length) * 100);
      if (percentBases >= 60) {
        return true;
      } else {
        return false;
      }
    },
  };
};

let testSubjects = [];
let count = 1;
while(testSubjects.length < 30) {
  let testPAequor = pAequorFactory(count, mockUpStrand()); 
  if(testPAequor.willLikelySurvive() === true) {
    testSubjects.push(testPAequor);
    count++;
  }
}
console.log(testSubjects);
