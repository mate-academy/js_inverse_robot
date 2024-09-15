'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {}; // a new empty object

  for (const key in robot) {
    // check if new obj has the same values

    if (newRobot.hasOwnProperty(robot[key])) {
      return null;
    }
    // else switch keys and values

    newRobot[robot[key]] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
