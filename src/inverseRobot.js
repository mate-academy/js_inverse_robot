'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const object = {};

  for (const i in robot) {
    if (object.hasOwnProperty(robot[i])) {
      return null;
    }
    object[robot[i]] = i;
  }

  return object;
}

module.exports = inverseRobot;
