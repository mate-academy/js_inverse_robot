'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const obj = {};

  for (const property in robot) {
    const val = robot[property];

    if (obj.hasOwnProperty(val)) {
      return null;
    }

    obj[val] = property;
  }

  return obj;
}

module.exports = inverseRobot;
