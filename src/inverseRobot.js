'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const keysArray = Object.values(robot);

  for (let i = 1; i < keysArray.length; i++) {
    if (keysArray[i - 1] === keysArray[i]) {
      return null;
    }
  }

  const valuesArray = Object.keys(robot);

  for (let i = 0; i < valuesArray.length; i++) {
    for (let j = i + 1; j < valuesArray.length; j++) {
      if (robot[valuesArray[i]] === robot[valuesArray[j]]) {
        return null;
      }
    }
  }

  const invertedRobot = {};

  for (const [keys, values] of Object.entries(robot)) {
    invertedRobot[values] = keys;
  }

  return invertedRobot;
}

module.exports = inverseRobot;
