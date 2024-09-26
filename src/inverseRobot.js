'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newRobot = { ...robot };

  for (const key in newRobot) {
    if (newRobot[key] in newRobot) {
      return null;
    } else {
      newRobot[newRobot[key]] = key;
      delete newRobot[key];
    }
  }

  return newRobot;
}

module.exports = inverseRobot;
