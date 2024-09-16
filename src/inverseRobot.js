'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const object = {};

  for (const part in robot) {
    const key = robot[part];

    if (object.hasOwnProperty(key)) {
      return null;
    }

    object[key] = part;
  }

  return object;
}

module.exports = inverseRobot;
