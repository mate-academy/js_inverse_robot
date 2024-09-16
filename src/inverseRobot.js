'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  for (const [key, value] of Object.entries(robot)) {
    delete robot[key];

    if (!robot.hasOwnProperty(value)) {
      robot[value] = key;
    } else {
      return null;
    }
  }

  return robot;
}

module.exports = inverseRobot;
