'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newObj = {};
  const keysRobot = Object.keys(robot);
  const keysValues = Object.values(robot);

  for (let i = 0; i < keysValues.length; i++) {
    newObj[keysValues[i]] = keysRobot[i];

    for (let y = i + 1; y < keysValues.length; y++) {
      if (keysValues[i] === keysValues[y]) {
        return null;
      }
    }
  }

  return newObj;
}
module.exports = inverseRobot;
