'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const values = Object.values(robot);

  if (values.length !== new Set(values).size) {
    return null;
  }

  const swapped = Object.entries(robot).map(([key, value]) => [value, key]);

  return Object.fromEntries(swapped);
}

module.exports = inverseRobot;
