'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverted = {};

  for (const key in robot) {
    const prop = robot[key];

    if (inverted.hasOwnProperty([prop])) {
      return null;
    }

    inverted[prop] = key;
  }

  return inverted;
}

module.exports = inverseRobot;
