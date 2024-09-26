'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let inverse = {};

  for (const key in robot) {
    inverse[robot[key]] = key;
  }

  if (Object.keys(inverse).length !== Object.keys(robot).length) {
    inverse = null;
  }

  return inverse;
}

module.exports = inverseRobot;
