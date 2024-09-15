'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const copy = {};

  for (const prop in robot) {
    const prop2 = robot[prop];

    if (copy.hasOwnProperty(prop2)) {
      return null;
    }

    copy[prop2] = prop;
  }

  return copy;
}

module.exports = inverseRobot;
