'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const values = Object.values(robot);

  if (new Set(values).size !== values.length) {
    return null;
  }

  const inversed = Object.entries(robot).map(
    ([key, value]) => [value, key],
  );

  return Object.fromEntries(inversed);
}

module.exports = inverseRobot;
