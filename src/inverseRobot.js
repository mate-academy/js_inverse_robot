'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverted = {};
  const values = [];

  for (const key in robot) {
    inverted[robot[key]] = key;

    if (values.includes(robot[key])) {
      return null;
    }
    values.push(robot[key]);
  }

  return inverted;
}

module.exports = inverseRobot;
