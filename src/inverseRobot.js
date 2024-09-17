'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRob = {};
  const newRobNames = Object.values(robot);
  const newRobValues = Object.keys(robot);

  for (let i = 0; i < newRobValues.length; i++) {
    for (const key in newRob) {
      if (`${key}` === newRobNames[i]) {
        return null;
      }
    }
    newRob[(newRobNames[i])] = newRobValues[i];
  }

  return newRob;
}

module.exports = inverseRobot;
