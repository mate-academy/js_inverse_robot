'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const keys = Object.keys(robot);
  const values = Object.values(robot);

  const inverse = {};

  for (let i = 0; i < values.length; i++) {
    if (values.slice(i + 1).includes(values[i])) {
      return null;
    }
    inverse[values[i]] = keys[i];
  }

  return inverse;
}

module.exports = inverseRobot;
