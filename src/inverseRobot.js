'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotDublicate = {};

  for (const key in robot) {
    const value = robot[key];

    if (!(value in robotDublicate)) {
      robotDublicate[value] = key;
    } else {
      return null;
    }
  }

  return robotDublicate;
}

module.exports = inverseRobot;
