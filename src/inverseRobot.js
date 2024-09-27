'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const hellMachine = {};

  for (const key in robot) {
    if (hellMachine.hasOwnProperty(robot[key])) {
      return null;
    }
    hellMachine[robot[key]] = key;
  }

  return hellMachine;
}

module.exports = inverseRobot;
